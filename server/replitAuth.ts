import * as client from "openid-client";
import { Strategy, type VerifyFunction } from "openid-client/passport";

import passport from "passport";
import session from "express-session";
import type { Express, RequestHandler } from "express";
import memoize from "memoizee";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";

const getOidcConfig = memoize(
  async () => {
    return await client.discovery(
      new URL(process.env.ISSUER_URL ?? "https://replit.com/oidc"),
      process.env.REPL_ID!
    );
  },
  { maxAge: 3600 * 1000 }
);

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions",
  });

  // Require strong session secret in production
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret && process.env.NODE_ENV === 'production') {
    throw new Error('SESSION_SECRET environment variable is required in production');
  }
  if (!sessionSecret && process.env.NODE_ENV !== 'production') {
    console.warn('⚠️  Using default session secret in development. Set SESSION_SECRET for production.');
  }

  // Set secure cookie settings based on environment
  const isProduction = process.env.NODE_ENV === 'production';

  return session({
    secret: sessionSecret || 'dev-secret-key-please-change',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    proxy: isProduction, // Trust the reverse proxy in production
    cookie: {
      httpOnly: true,
      secure: isProduction, // Use secure cookies in production (HTTPS)
      sameSite: isProduction ? 'none' : 'lax', // 'none' required for cross-site cookies in production
      maxAge: sessionTtl,
    },
  });
}

function updateUserSession(
  user: any,
  tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers
) {
  user.claims = tokens.claims();
  user.access_token = tokens.access_token;
  user.refresh_token = tokens.refresh_token;
  user.expires_at = user.claims?.exp;
}

function setupDevelopmentAuth(app: Express) {
  // SECURITY: Only register development auth endpoints in development environment
  if (process.env.NODE_ENV !== 'development') {
    console.log('🔒 Development auth endpoints disabled in production');
    return;
  }

  console.log('⚠️  Development auth endpoints enabled (NODE_ENV=development)');
  
  // Development-only auth endpoints
  app.get("/api/auth/login", (req, res) => {
    const mockUser = {
      claims: {
        sub: 'dev-user',
        email: 'dev@example.com',
        first_name: 'Dev',
        last_name: 'User',
        profile_image_url: null,
        exp: Math.floor(Date.now() / 1000) + 3600 // expires in 1 hour
      },
      expires_at: Math.floor(Date.now() / 1000) + 3600
    };

    req.login(mockUser, (err) => {
      if (err) {
        console.error("Development login error:", err);
        return res.status(500).json({ message: "Login failed" });
      }
      res.json({ message: "Logged in successfully", user: mockUser.claims });
    });
  });

  app.get("/api/auth/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        console.error("Development logout error:", err);
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });
}

async function upsertUser(
  claims: any,
) {
  await storage.upsertUser({
    id: claims["sub"],
    email: claims["email"],
    firstName: claims["first_name"],
    lastName: claims["last_name"],
    profileImageUrl: claims["profile_image_url"],
  });
}

export async function setupAuth(app: Express) {
  // Set trust proxy based on environment
  const trustProxy = process.env.TRUST_PROXY === 'true' || process.env.NODE_ENV === 'production';
  if (trustProxy) {
    app.set("trust proxy", 1);
  }

  app.use(getSession());
  app.use(passport.initialize());
  app.use(passport.session());

  // Only set up development auth endpoints in development environment
  setupDevelopmentAuth(app);

  // Check for required environment variables
  if (!process.env.REPLIT_DOMAINS) {
    console.warn("REPLIT_DOMAINS not set - using development auth only");
    return;
  }

  if (!process.env.REPL_ID) {
    console.warn("REPL_ID not set - using development auth only");
    return;
  }

  const config = await getOidcConfig();

  const verify: VerifyFunction = async (
    tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers,
    verified: passport.AuthenticateCallback
  ) => {
    const user = {};
    updateUserSession(user, tokens);
    await upsertUser(tokens.claims());
    verified(null, user);
  };

  for (const domain of process.env
    .REPLIT_DOMAINS!.split(",")) {
    const strategy = new Strategy(
      {
        name: `replitauth:${domain}`,
        config,
        scope: "openid email profile offline_access",
        callbackURL: `https://${domain}/api/callback`,
      },
      verify,
    );
    passport.use(strategy);
  }

  passport.serializeUser((user: Express.User, cb) => cb(null, user));
  passport.deserializeUser((user: Express.User, cb) => cb(null, user));

  app.get("/api/login", (req, res, next) => {
    passport.authenticate(`replitauth:${req.hostname}`, {
      prompt: "login consent",
      scope: ["openid", "email", "profile", "offline_access"],
    })(req, res, next);
  });

  app.get("/api/callback", (req, res, next) => {
    passport.authenticate(`replitauth:${req.hostname}`, {
      successReturnToOrRedirect: "/",
      failureRedirect: "/api/login",
    })(req, res, next);
  });

  app.get("/api/logout", (req, res) => {
    req.logout(() => {
      res.redirect(
        client.buildEndSessionUrl(config, {
          client_id: process.env.REPL_ID!,
          post_logout_redirect_uri: `${req.protocol}://${req.hostname}`,
        }).href
      );
    });
  });
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const user = req.user as any;

  // In development, check for OIDC claim overrides first (for testing)
  if (process.env.NODE_ENV === 'development') {
    // Check for OIDC claim override cookie (used in testing)
    const claimsOverride = req.cookies?.__CLAIMS__OVERRIDE;
    
    if (claimsOverride) {
      try {
        const overrideClaims = JSON.parse(claimsOverride);
        
        if (overrideClaims && overrideClaims.sub) {
          // Ensure the user exists in the database
          try {
            await upsertUser(overrideClaims);
          } catch (error) {
            console.warn("Failed to upsert user for OIDC override:", error);
          }
          
          // Create a mock user with the override claims
          req.user = {
            claims: overrideClaims,
            expires_at: Math.floor(Date.now() / 1000) + 3600 // 1 hour from now
          };
          return next();
        }
      } catch (error) {
        console.warn("Failed to parse OIDC claim override:", error);
      }
    }
  }

  if (!req.isAuthenticated() || !user?.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // SECURITY: Only allow development user bypass in development environment
  const isDevelopmentUser = user.claims?.sub === 'dev-user' && user.claims?.email === 'dev@example.com';
  
  if (isDevelopmentUser) {
    if (process.env.NODE_ENV !== 'development') {
      console.error('🚨 SECURITY: Development user detected in production environment');
      return res.status(401).json({ message: "Unauthorized" });
    }
    console.log("Development user detected - allowing request (NODE_ENV=development)");
    return next();
  }

  // For production users, check token expiration and refresh if needed
  const now = Math.floor(Date.now() / 1000);
  if (now <= user.expires_at) {
    return next();
  }

  const refreshToken = user.refresh_token;
  if (!refreshToken) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  try {
    const config = await getOidcConfig();
    const tokenResponse = await client.refreshTokenGrant(config, refreshToken);
    updateUserSession(user, tokenResponse);
    return next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
};

// Middleware that allows either Replit auth OR admin session
// This is for content routes that admin users should be able to access
export const isAuthenticatedOrAdmin: RequestHandler = async (req, res, next) => {
  const session = (req as any).session;
  
  // First check: Admin session (database-backed admin login)
  if (session?.isAdmin && session?.adminEmail) {
    // Set a mock user for admin session so routes can use req.user
    (req as any).user = {
      claims: {
        sub: `admin-${session.adminEmail}`,
        email: session.adminEmail,
      },
      expires_at: Math.floor(Date.now() / 1000) + 3600
    };
    return next();
  }
  
  // Second check: Replit OAuth or dev user
  const user = req.user as any;
  
  // In development, check for OIDC claim overrides first (for testing)
  if (process.env.NODE_ENV === 'development') {
    const claimsOverride = req.cookies?.__CLAIMS__OVERRIDE;
    
    if (claimsOverride) {
      try {
        const overrideClaims = JSON.parse(claimsOverride);
        
        if (overrideClaims && overrideClaims.sub) {
          try {
            await upsertUser(overrideClaims);
          } catch (error) {
            console.warn("Failed to upsert user for OIDC override:", error);
          }
          
          req.user = {
            claims: overrideClaims,
            expires_at: Math.floor(Date.now() / 1000) + 3600
          } as any;
          return next();
        }
      } catch (error) {
        console.warn("Failed to parse OIDC claim override:", error);
      }
    }
  }

  if (!req.isAuthenticated() || !user?.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // SECURITY: Only allow development user bypass in development environment
  const isDevelopmentUser = user.claims?.sub === 'dev-user' && user.claims?.email === 'dev@example.com';
  
  if (isDevelopmentUser) {
    if (process.env.NODE_ENV !== 'development') {
      console.error('🚨 SECURITY: Development user detected in production environment');
      return res.status(401).json({ message: "Unauthorized" });
    }
    return next();
  }

  // For production users, check token expiration
  const now = Math.floor(Date.now() / 1000);
  if (now <= user.expires_at) {
    return next();
  }

  // Try to refresh token
  const refreshToken = user.refresh_token;
  if (!refreshToken) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const config = await getOidcConfig();
    const tokenResponse = await client.refreshTokenGrant(config, refreshToken);
    updateUserSession(user, tokenResponse);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

// Admin authorization middleware
export const isAdmin: RequestHandler = async (req, res, next) => {
  const user = req.user as any;

  if (!req.isAuthenticated() || !user?.claims) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const userEmail = user.claims.email;
  if (!userEmail) {
    return res.status(403).json({ message: "Access denied: No email found" });
  }

  // Get admin allowlist from environment
  const allowedEmails = process.env.ALLOWED_ADMIN_EMAILS || 'mattdpeterson@gmail.com';
  const adminEmails = allowedEmails.split(',').map(email => email.trim().toLowerCase());
  
  // Allow development user in development environment
  if (process.env.NODE_ENV === 'development' && userEmail === 'dev@example.com') {
    console.log('Development admin access granted');
    return next();
  }

  if (!adminEmails.includes(userEmail.toLowerCase())) {
    console.warn(`Access denied: ${userEmail} is not in admin allowlist`);
    return res.status(403).json({ message: "Access denied: Admin privileges required" });
  }

  console.log(`Admin access granted for ${userEmail}`);
  next();
};
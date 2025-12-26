import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, isAdmin } from "./replitAuth";
import { insertContentSchema, insertJobApplicationSchema, insertSiteContentSchema } from "@shared/schema";
import { ZodError } from "zod";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      // If auth is disabled, return a mock user
      if (!process.env.REPLIT_DOMAINS || !process.env.REPL_ID) {
        return res.json({
          id: 'dev-user',
          email: 'dev@example.com',
          firstName: 'Dev',
          lastName: 'User',
          profileImageUrl: null
        });
      }
      
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Content routes - public content only (published)
  app.get('/api/content', async (req, res) => {
    try {
      const content = await storage.getPublishedContent(); // Only published content for public access
      res.json(content);
    } catch (error) {
      console.error("Error fetching content:", error);
      res.status(500).json({ message: "Failed to fetch content" });
    }
  });

  // User's own content
  app.get('/api/content/my', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const content = await storage.getContent(userId);
      res.json(content);
    } catch (error) {
      console.error("Error fetching user content:", error);
      res.status(500).json({ message: "Failed to fetch content" });
    }
  });

  app.post('/api/content', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      // Validate request body
      const validatedData = insertContentSchema.parse(req.body);
      const content = await storage.createContent(validatedData, userId);
      res.json(content);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: "Invalid request data", 
          errors: error.errors 
        });
      }
      console.error("Error creating content:", error);
      res.status(500).json({ message: "Failed to create content" });
    }
  });

  app.put('/api/content/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      // Validate request body (partial update)
      const validatedData = insertContentSchema.partial().parse(req.body);
      const content = await storage.updateContent(req.params.id, validatedData, userId);
      res.json(content);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: "Invalid request data", 
          errors: error.errors 
        });
      }
      console.error("Error updating content:", error);
      res.status(500).json({ message: "Failed to update content" });
    }
  });

  app.delete('/api/content/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.deleteContent(req.params.id, userId);
      res.json({ message: "Content deleted successfully" });
    } catch (error) {
      console.error("Error deleting content:", error);
      res.status(500).json({ message: "Failed to delete content" });
    }
  });

  // Site content routes (CMS) - public read, admin write
  app.get('/api/site-content', async (req, res) => {
    try {
      const allContent = await storage.getAllSiteContent();
      res.json(allContent);
    } catch (error) {
      console.error("Error fetching site content:", error);
      res.status(500).json({ message: "Failed to fetch site content" });
    }
  });

  app.get('/api/site-content/:sectionKey', async (req, res) => {
    try {
      const section = await storage.getSiteContent(req.params.sectionKey);
      if (!section) {
        return res.status(404).json({ message: "Section not found" });
      }
      res.json(section);
    } catch (error) {
      console.error("Error fetching site content section:", error);
      res.status(500).json({ message: "Failed to fetch site content section" });
    }
  });

  // Initialize default site content (run once)
  app.post('/api/site-content/init', async (req: any, res) => {
    try {
      // Check if content already exists
      const existing = await storage.getAllSiteContent();
      if (existing.length > 0) {
        return res.json({ message: "Site content already initialized", count: existing.length });
      }

      // Default hero content
      await storage.upsertSiteContent({
        sectionKey: 'hero',
        title: 'Hero Section',
        content: {
          name: 'Matt D. Peterson',
          badge: 'Chief Product Officer at AgencyKPI',
          tagline: 'Building the Future of InsurTech & Product Innovation',
          bio: 'Currently leading product expansion at AgencyKPI, building business intelligence platforms that transform how insurance networks operate. Passionate about sharing insights on product strategy, AI experimentation, and scaling technology teams through transparent, iterative development.',
          email: 'mattdpeterson@gmail.com',
          phone: '404-218-5174',
          linkedinUrl: 'https://www.linkedin.com/in/mattdpeterson/'
        }
      });

      // Default quick actions
      await storage.upsertSiteContent({
        sectionKey: 'quick_actions',
        title: 'Quick Actions',
        content: [
          {
            title: 'Chat with Matt',
            description: 'Ask questions about my experience and background',
            icon: 'MessageSquare',
            href: '/chat',
            colorClass: 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
          },
          {
            title: 'View Resume',
            description: 'Detailed professional experience and achievements',
            icon: 'FileText',
            href: '/resume',
            colorClass: 'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300'
          },
          {
            title: 'Innovation Lab',
            description: 'Explore current projects, experiments, and strategic insights',
            icon: 'Lightbulb',
            href: '/innovation',
            colorClass: 'bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300'
          }
        ]
      });

      // Default CTA section
      await storage.upsertSiteContent({
        sectionKey: 'cta',
        title: 'Call to Action',
        content: {
          title: "Let's Build Together",
          description: 'Always excited to discuss product strategy, share insights, and collaborate on innovative challenges that shape the future of technology.',
          primaryButtonText: 'Start a Conversation',
          primaryButtonHref: '/chat',
          secondaryButtonText: 'Send Email',
          secondaryButtonEmail: 'mattdpeterson@gmail.com'
        }
      });

      res.json({ message: "Site content initialized successfully", count: 3 });
    } catch (error) {
      console.error("Error initializing site content:", error);
      res.status(500).json({ message: "Failed to initialize site content" });
    }
  });

  // Admin-only: update site content
  app.put('/api/site-content/:sectionKey', async (req: any, res) => {
    try {
      // Check if admin is logged in via session
      if (!req.session?.isAdmin) {
        return res.status(401).json({ message: "Admin access required" });
      }
      
      const validatedData = insertSiteContentSchema.parse({
        sectionKey: req.params.sectionKey,
        title: req.body.title,
        content: req.body.content,
      });
      
      const updated = await storage.upsertSiteContent(validatedData);
      res.json(updated);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: "Invalid request data", 
          errors: error.errors 
        });
      }
      console.error("Error updating site content:", error);
      res.status(500).json({ message: "Failed to update site content" });
    }
  });

  // Job application routes (user's own job applications)
  app.get('/api/jobs', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const jobs = await storage.getJobApplications(userId);
      res.json(jobs);
    } catch (error) {
      console.error("Error fetching job applications:", error);
      res.status(500).json({ message: "Failed to fetch job applications" });
    }
  });

  // Admin login route - authenticates against database with hashed password
  app.post('/api/admin/login', async (req, res) => {
    const debugInfo: any = {};
    
    try {
      const { email, password } = req.body;
      
      // DEBUG: Capture environment and request info
      debugInfo.env = {
        NODE_ENV: process.env.NODE_ENV,
        hasSession: !!(req as any).session,
        sessionID: (req as any).session?.id,
        xForwardedProto: req.headers['x-forwarded-proto'],
        secure: req.secure,
      };
      console.log('[ADMIN LOGIN DEBUG]', debugInfo.env);
      
      if (!email || !password) {
        return res.status(400).json({ 
          success: false, 
          message: "Email and password are required",
          debug: debugInfo
        });
      }
      
      // Look up admin user in database
      const adminUser = await storage.getAdminUserByEmail(email);
      debugInfo.userLookup = { found: !!adminUser, email };
      console.log('[ADMIN LOGIN DEBUG] User lookup:', debugInfo.userLookup);
      
      if (!adminUser) {
        return res.status(401).json({ 
          success: false, 
          message: "Invalid admin credentials",
          debug: debugInfo
        });
      }
      
      // Verify password using bcrypt
      const isValidPassword = await bcrypt.compare(password, adminUser.passwordHash);
      debugInfo.passwordCheck = { isValid: isValidPassword };
      console.log('[ADMIN LOGIN DEBUG] Password check:', debugInfo.passwordCheck);
      
      if (!isValidPassword) {
        return res.status(401).json({ 
          success: false, 
          message: "Invalid admin credentials",
          debug: debugInfo
        });
      }
      
      // Set admin session and explicitly save
      (req as any).session.isAdmin = true;
      (req as any).session.adminEmail = email;
      
      debugInfo.sessionBeforeSave = {
        sessionID: (req as any).session.id,
        isAdmin: (req as any).session.isAdmin,
        adminEmail: (req as any).session.adminEmail
      };
      console.log('[ADMIN LOGIN DEBUG] Session before save:', debugInfo.sessionBeforeSave);
      
      // Explicitly save session to ensure it persists
      let saveError: any = null;
      await new Promise<void>((resolve, reject) => {
        (req as any).session.save((err: any) => {
          if (err) {
            saveError = err;
            console.error('[ADMIN LOGIN DEBUG] Session save error:', err);
            reject(err);
          } else {
            console.log('[ADMIN LOGIN DEBUG] Session saved successfully');
            resolve();
          }
        });
      });
      
      debugInfo.sessionSaved = true;
      
      res.json({ 
        success: true, 
        message: "Admin login successful",
        redirectTo: "/admin/settings",
        debug: debugInfo
      });
    } catch (error: any) {
      console.error("[ADMIN LOGIN DEBUG] Error during admin login:", error);
      debugInfo.error = error?.message || String(error);
      res.status(500).json({ message: "Admin login failed", debug: debugInfo });
    }
  });

  // Check admin session status
  app.get('/api/admin/session', async (req, res) => {
    // Prevent caching of session status
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    
    const session = (req as any).session;
    
    // DEBUG: Capture session check info
    const debugInfo = {
      NODE_ENV: process.env.NODE_ENV,
      hasSession: !!session,
      sessionID: session?.id,
      isAdmin: session?.isAdmin,
      adminEmail: session?.adminEmail,
      hasCookie: !!req.headers.cookie,
    };
    console.log('[ADMIN SESSION DEBUG]', debugInfo);
    
    if (session?.isAdmin && session?.adminEmail) {
      res.json({ 
        isAdmin: true, 
        email: session.adminEmail,
        debug: debugInfo
      });
    } else {
      res.json({ isAdmin: false, debug: debugInfo });
    }
  });

  // Admin logout
  app.post('/api/admin/logout', async (req, res) => {
    const session = (req as any).session;
    if (session) {
      session.isAdmin = false;
      session.adminEmail = null;
      
      // Explicitly save session
      await new Promise<void>((resolve, reject) => {
        session.save((err: any) => {
          if (err) reject(err);
          else resolve();
        });
      });
    }
    res.json({ success: true, message: "Logged out successfully" });
  });

  // Initialize admin user (run once to seed the database)
  app.post('/api/admin/init', async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }
      
      // Check if admin already exists
      const existingAdmin = await storage.getAdminUserByEmail(email);
      if (existingAdmin) {
        return res.json({ message: "Admin user already exists", email });
      }
      
      // Hash the password with bcrypt
      const saltRounds = 10;
      const passwordHash = await bcrypt.hash(password, saltRounds);
      
      // Create the admin user
      const admin = await storage.createAdminUser({ email, passwordHash });
      
      res.json({ message: "Admin user created successfully", email: admin.email });
    } catch (error) {
      console.error("Error initializing admin user:", error);
      res.status(500).json({ message: "Failed to initialize admin user" });
    }
  });

  // Admin route to see all job applications  
  app.get('/api/admin/jobs', isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const jobs = await storage.getJobApplications(); // No userId = admin gets all
      res.json(jobs);
    } catch (error) {
      console.error("Error fetching job applications:", error);
      res.status(500).json({ message: "Failed to fetch job applications" });
    }
  });

  app.post('/api/jobs', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      // Validate request body
      const validatedData = insertJobApplicationSchema.parse(req.body);
      const job = await storage.createJobApplication(validatedData, userId);
      res.json(job);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: "Invalid request data", 
          errors: error.errors 
        });
      }
      console.error("Error creating job application:", error);
      res.status(500).json({ message: "Failed to create job application" });
    }
  });

  app.put('/api/jobs/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      // Validate request body (partial update)
      const validatedData = insertJobApplicationSchema.partial().parse(req.body);
      const job = await storage.updateJobApplication(req.params.id, validatedData, userId);
      res.json(job);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: "Invalid request data", 
          errors: error.errors 
        });
      }
      console.error("Error updating job application:", error);
      res.status(500).json({ message: "Failed to update job application" });
    }
  });

  app.delete('/api/jobs/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      await storage.deleteJobApplication(req.params.id, userId);
      res.json({ message: "Job application deleted successfully" });
    } catch (error) {
      console.error("Error deleting job application:", error);
      res.status(500).json({ message: "Failed to delete job application" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

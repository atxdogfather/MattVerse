import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, isAdmin } from "./replitAuth";
import { insertContentSchema, insertJobApplicationSchema, insertSiteContentSchema } from "@shared/schema";
import { ZodError } from "zod";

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

  // Admin login route with hardcoded credentials
  app.post('/api/admin/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      
      // Hardcoded admin credentials as requested
      const ADMIN_EMAIL = 'mattdpeterson@gmail.com';
      const ADMIN_PASSWORD = 'Meivnt49Fupiruh8';
      
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        // Set admin session
        (req as any).session.isAdmin = true;
        (req as any).session.adminEmail = email;
        
        res.json({ 
          success: true, 
          message: "Admin login successful",
          redirectTo: "/admin/settings"
        });
      } else {
        res.status(401).json({ 
          success: false, 
          message: "Invalid admin credentials" 
        });
      }
    } catch (error) {
      console.error("Error during admin login:", error);
      res.status(500).json({ message: "Admin login failed" });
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

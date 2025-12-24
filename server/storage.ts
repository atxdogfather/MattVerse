import { 
  type User, 
  type UpsertUser,
  type Content,
  type InsertContent,
  type JobApplication,
  type InsertJobApplication,
  type SiteContent,
  type InsertSiteContent,
  type AdminUser,
  type InsertAdminUser,
  users,
  content,
  jobApplications,
  siteContent,
  adminUsers
} from "@shared/schema";
import { db, withUserContext, withAdminContext } from "./db";
import { eq, and } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Content operations
  getContent(userId?: string): Promise<Content[]>;
  getPublishedContent(): Promise<Content[]>;
  createContent(content: InsertContent, userId: string): Promise<Content>;
  updateContent(id: string, content: Partial<InsertContent>, userId: string): Promise<Content>;
  deleteContent(id: string, userId: string): Promise<void>;
  
  // Job application operations  
  getJobApplications(userId?: string): Promise<JobApplication[]>;
  createJobApplication(application: InsertJobApplication, userId: string): Promise<JobApplication>;
  updateJobApplication(id: string, application: Partial<InsertJobApplication>, userId: string): Promise<JobApplication>;
  deleteJobApplication(id: string, userId: string): Promise<void>;
  
  // Site content operations (CMS)
  getSiteContent(sectionKey: string): Promise<SiteContent | undefined>;
  getAllSiteContent(): Promise<SiteContent[]>;
  upsertSiteContent(data: InsertSiteContent): Promise<SiteContent>;
  
  // Admin user operations
  getAdminUserByEmail(email: string): Promise<AdminUser | undefined>;
  createAdminUser(data: InsertAdminUser): Promise<AdminUser>;
}

export class DatabaseStorage implements IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          email: userData.email,
          firstName: userData.firstName,
          lastName: userData.lastName,
          profileImageUrl: userData.profileImageUrl,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Content operations
  async getContent(userId?: string): Promise<Content[]> {
    if (userId) {
      // Use user context for reading user's own content
      return await withUserContext(userId, async (contextDb) => {
        return await contextDb.select().from(content).where(eq(content.userId, userId));
      });
    }
    // Admin access to all content using privileged context
    return await withAdminContext(async (contextDb) => {
      return await contextDb.select().from(content);
    });
  }

  async getPublishedContent(): Promise<Content[]> {
    // SECURITY: Only return published content for public access (no user context needed)
    return await db.select().from(content).where(eq(content.published, 'true'));
  }

  async createContent(contentData: InsertContent, userId: string): Promise<Content> {
    return await withUserContext(userId, async (contextDb) => {
      const [newContent] = await contextDb
        .insert(content)
        .values({ ...contentData, userId })
        .returning();
      return newContent;
    });
  }

  async updateContent(id: string, contentData: Partial<InsertContent>, userId: string): Promise<Content> {
    return await withUserContext(userId, async (contextDb) => {
      const [updated] = await contextDb
        .update(content)
        .set({ ...contentData, updatedAt: new Date() })
        .where(and(eq(content.id, id), eq(content.userId, userId)))
        .returning();
      if (!updated) throw new Error('Content not found or access denied');
      return updated;
    });
  }

  async deleteContent(id: string, userId: string): Promise<void> {
    await withUserContext(userId, async (contextDb) => {
      const result = await contextDb
        .delete(content)
        .where(and(eq(content.id, id), eq(content.userId, userId)));
      if (result.rowCount === 0) throw new Error('Content not found or access denied');
    });
  }

  // Job application operations
  async getJobApplications(userId?: string): Promise<JobApplication[]> {
    if (userId) {
      // Use user context for reading user's own job applications
      return await withUserContext(userId, async (contextDb) => {
        return await contextDb.select().from(jobApplications).where(eq(jobApplications.userId, userId));
      });
    }
    // Admin access to all job applications using privileged context
    return await withAdminContext(async (contextDb) => {
      return await contextDb.select().from(jobApplications);
    });
  }

  async createJobApplication(applicationData: InsertJobApplication, userId: string): Promise<JobApplication> {
    return await withUserContext(userId, async (contextDb) => {
      const [newApplication] = await contextDb
        .insert(jobApplications)
        .values({ ...applicationData, userId })
        .returning();
      return newApplication;
    });
  }

  async updateJobApplication(id: string, applicationData: Partial<InsertJobApplication>, userId: string): Promise<JobApplication> {
    return await withUserContext(userId, async (contextDb) => {
      const [updated] = await contextDb
        .update(jobApplications)
        .set({ ...applicationData, updatedAt: new Date() })
        .where(and(eq(jobApplications.id, id), eq(jobApplications.userId, userId)))
        .returning();
      if (!updated) throw new Error('Job application not found or access denied');
      return updated;
    });
  }

  async deleteJobApplication(id: string, userId: string): Promise<void> {
    await withUserContext(userId, async (contextDb) => {
      const result = await contextDb
        .delete(jobApplications)
        .where(and(eq(jobApplications.id, id), eq(jobApplications.userId, userId)));
      if (result.rowCount === 0) throw new Error('Job application not found or access denied');
    });
  }

  // Site content operations (CMS) - public read, admin write
  async getSiteContent(sectionKey: string): Promise<SiteContent | undefined> {
    const [section] = await db.select().from(siteContent).where(eq(siteContent.sectionKey, sectionKey));
    return section || undefined;
  }

  async getAllSiteContent(): Promise<SiteContent[]> {
    return await db.select().from(siteContent);
  }

  async upsertSiteContent(data: InsertSiteContent): Promise<SiteContent> {
    const [result] = await db
      .insert(siteContent)
      .values(data)
      .onConflictDoUpdate({
        target: siteContent.sectionKey,
        set: {
          title: data.title,
          content: data.content,
          updatedAt: new Date(),
        },
      })
      .returning();
    return result;
  }

  // Admin user operations
  async getAdminUserByEmail(email: string): Promise<AdminUser | undefined> {
    const [admin] = await db.select().from(adminUsers).where(eq(adminUsers.email, email));
    return admin || undefined;
  }

  async createAdminUser(data: InsertAdminUser): Promise<AdminUser> {
    const [admin] = await db
      .insert(adminUsers)
      .values(data)
      .onConflictDoUpdate({
        target: adminUsers.email,
        set: {
          passwordHash: data.passwordHash,
          updatedAt: new Date(),
        },
      })
      .returning();
    return admin;
  }
}

export const storage = new DatabaseStorage();

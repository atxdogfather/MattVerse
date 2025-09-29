import { 
  type User, 
  type UpsertUser,
  type Content,
  type InsertContent,
  type JobApplication,
  type InsertJobApplication,
  users,
  content,
  jobApplications
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Content operations
  getContent(userId?: string): Promise<Content[]>;
  createContent(content: InsertContent, userId: string): Promise<Content>;
  updateContent(id: string, content: Partial<InsertContent>, userId: string): Promise<Content>;
  deleteContent(id: string, userId: string): Promise<void>;
  
  // Job application operations  
  getJobApplications(userId?: string): Promise<JobApplication[]>;
  createJobApplication(application: InsertJobApplication, userId: string): Promise<JobApplication>;
  updateJobApplication(id: string, application: Partial<InsertJobApplication>, userId: string): Promise<JobApplication>;
  deleteJobApplication(id: string, userId: string): Promise<void>;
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
      return await db.select().from(content).where(eq(content.userId, userId));
    }
    // Return all content if no userId provided (for admin/public content)
    return await db.select().from(content);
  }

  async createContent(contentData: InsertContent, userId: string): Promise<Content> {
    const [newContent] = await db
      .insert(content)
      .values({ ...contentData, userId })
      .returning();
    return newContent;
  }

  async updateContent(id: string, contentData: Partial<InsertContent>, userId: string): Promise<Content> {
    const [updated] = await db
      .update(content)
      .set({ ...contentData, updatedAt: new Date() })
      .where(and(eq(content.id, id), eq(content.userId, userId)))
      .returning();
    if (!updated) throw new Error('Content not found or access denied');
    return updated;
  }

  async deleteContent(id: string, userId: string): Promise<void> {
    const result = await db
      .delete(content)
      .where(and(eq(content.id, id), eq(content.userId, userId)));
    if (result.rowCount === 0) throw new Error('Content not found or access denied');
  }

  // Job application operations
  async getJobApplications(userId?: string): Promise<JobApplication[]> {
    if (userId) {
      return await db.select().from(jobApplications).where(eq(jobApplications.userId, userId));
    }
    // Return all job applications if no userId provided (for admin)
    return await db.select().from(jobApplications);
  }

  async createJobApplication(applicationData: InsertJobApplication, userId: string): Promise<JobApplication> {
    const [newApplication] = await db
      .insert(jobApplications)
      .values({ ...applicationData, userId })
      .returning();
    return newApplication;
  }

  async updateJobApplication(id: string, applicationData: Partial<InsertJobApplication>, userId: string): Promise<JobApplication> {
    const [updated] = await db
      .update(jobApplications)
      .set({ ...applicationData, updatedAt: new Date() })
      .where(and(eq(jobApplications.id, id), eq(jobApplications.userId, userId)))
      .returning();
    if (!updated) throw new Error('Job application not found or access denied');
    return updated;
  }

  async deleteJobApplication(id: string, userId: string): Promise<void> {
    const result = await db
      .delete(jobApplications)
      .where(and(eq(jobApplications.id, id), eq(jobApplications.userId, userId)));
    if (result.rowCount === 0) throw new Error('Job application not found or access denied');
  }
}

export const storage = new DatabaseStorage();

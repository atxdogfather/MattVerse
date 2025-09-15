import { 
  type User, 
  type UpsertUser,
  type Content,
  type InsertContent,
  type JobApplication,
  type InsertJobApplication 
} from "@shared/schema";
import { randomUUID } from "crypto";

// Interface for storage operations
export interface IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Content operations
  getContent(): Promise<Content[]>;
  createContent(content: InsertContent): Promise<Content>;
  updateContent(id: string, content: Partial<InsertContent>): Promise<Content>;
  deleteContent(id: string): Promise<void>;
  
  // Job application operations  
  getJobApplications(): Promise<JobApplication[]>;
  createJobApplication(application: InsertJobApplication): Promise<JobApplication>;
  updateJobApplication(id: string, application: Partial<InsertJobApplication>): Promise<JobApplication>;
  deleteJobApplication(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private content: Map<string, Content>;
  private jobApplications: Map<string, JobApplication>;

  constructor() {
    this.users = new Map();
    this.content = new Map();
    this.jobApplications = new Map();
  }

  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const now = new Date();
    const userId = userData.id || randomUUID();
    const existingUser = this.users.get(userId);
    
    const user: User = {
      id: userId,
      email: userData.email ?? null,
      firstName: userData.firstName ?? null,
      lastName: userData.lastName ?? null,
      profileImageUrl: userData.profileImageUrl ?? null,
      createdAt: existingUser?.createdAt || now,
      updatedAt: now,
    };
    
    this.users.set(user.id, user);
    return user;
  }

  // Content operations
  async getContent(): Promise<Content[]> {
    return Array.from(this.content.values());
  }

  async createContent(contentData: InsertContent): Promise<Content> {
    const id = randomUUID();
    const now = new Date();
    const content: Content = {
      id,
      title: contentData.title,
      slug: contentData.slug,
      type: contentData.type,
      content: contentData.content,
      excerpt: contentData.excerpt ?? null,
      tags: contentData.tags ?? null,
      published: contentData.published ?? 'false',
      createdAt: now,
      updatedAt: now,
    };
    this.content.set(id, content);
    return content;
  }

  async updateContent(id: string, contentData: Partial<InsertContent>): Promise<Content> {
    const existing = this.content.get(id);
    if (!existing) throw new Error('Content not found');
    
    const updated: Content = {
      ...existing,
      ...contentData,
      updatedAt: new Date(),
    };
    this.content.set(id, updated);
    return updated;
  }

  async deleteContent(id: string): Promise<void> {
    this.content.delete(id);
  }

  // Job application operations
  async getJobApplications(): Promise<JobApplication[]> {
    return Array.from(this.jobApplications.values());
  }

  async createJobApplication(applicationData: InsertJobApplication): Promise<JobApplication> {
    const id = randomUUID();
    const now = new Date();
    const application: JobApplication = {
      id,
      company: applicationData.company,
      position: applicationData.position,
      status: applicationData.status,
      applicationDate: applicationData.applicationDate,
      followUpDate: applicationData.followUpDate ?? null,
      notes: applicationData.notes ?? null,
      jobUrl: applicationData.jobUrl ?? null,
      salary: applicationData.salary ?? null,
      contactPerson: applicationData.contactPerson ?? null,
      contactEmail: applicationData.contactEmail ?? null,
      createdAt: now,
      updatedAt: now,
    };
    this.jobApplications.set(id, application);
    return application;
  }

  async updateJobApplication(id: string, applicationData: Partial<InsertJobApplication>): Promise<JobApplication> {
    const existing = this.jobApplications.get(id);
    if (!existing) throw new Error('Job application not found');
    
    const updated: JobApplication = {
      ...existing,
      ...applicationData,
      updatedAt: new Date(),
    };
    this.jobApplications.set(id, updated);
    return updated;
  }

  async deleteJobApplication(id: string): Promise<void> {
    this.jobApplications.delete(id);
  }
}

export const storage = new MemStorage();

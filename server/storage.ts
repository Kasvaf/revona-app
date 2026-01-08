// Reference: blueprint:javascript_database
import { 
  users, 
  applications, 
  documents, 
  offers, 
  signatures,
  type User, 
  type InsertUser,
  type Application,
  type InsertApplication,
  type UpdateApplication,
  type Document,
  type InsertDocument,
  type Offer,
  type InsertOffer,
  type Signature,
  type InsertSignature,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;
  
  // Applications
  getApplication(id: string): Promise<Application | undefined>;
  getApplicationsByUser(userId: string): Promise<Application[]>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplication(id: string, updates: UpdateApplication): Promise<Application | undefined>;
  generateReferenceNumber(): Promise<string>;
  
  // Documents
  getDocument(id: string): Promise<Document | undefined>;
  getDocumentsByApplication(applicationId: string): Promise<Document[]>;
  createDocument(document: InsertDocument): Promise<Document>;
  updateDocumentStatus(id: string, status: string, rejectionReason?: string): Promise<Document | undefined>;
  deleteDocument(id: string): Promise<boolean>;
  
  // Offers
  getOffer(id: string): Promise<Offer | undefined>;
  getOffersByApplication(applicationId: string): Promise<Offer[]>;
  getFeaturedOffers(limit?: number): Promise<Offer[]>;
  createOffer(offer: InsertOffer): Promise<Offer>;
  updateOfferStatus(id: string, status: string): Promise<Offer | undefined>;
  
  // Signatures
  getSignature(id: string): Promise<Signature | undefined>;
  getSignaturesByApplication(applicationId: string): Promise<Signature[]>;
  createSignature(signature: InsertSignature): Promise<Signature>;
  signDocument(id: string, ipAddress?: string, userAgent?: string): Promise<Signature | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db.update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Applications
  async getApplication(id: string): Promise<Application | undefined> {
    const [application] = await db.select().from(applications).where(eq(applications.id, id));
    return application || undefined;
  }

  async getApplicationsByUser(userId: string): Promise<Application[]> {
    return await db.select()
      .from(applications)
      .where(eq(applications.userId, userId))
      .orderBy(desc(applications.createdAt));
  }

  async createApplication(insertApplication: InsertApplication): Promise<Application> {
    const referenceNumber = await this.generateReferenceNumber();
    const [application] = await db.insert(applications)
      .values({ ...insertApplication, referenceNumber })
      .returning();
    return application;
  }

  async updateApplication(id: string, updates: UpdateApplication): Promise<Application | undefined> {
    const [application] = await db.update(applications)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(applications.id, id))
      .returning();
    return application || undefined;
  }

  async generateReferenceNumber(): Promise<string> {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 900000) + 100000;
    return `REV-${year}-${random}`;
  }

  // Documents
  async getDocument(id: string): Promise<Document | undefined> {
    const [document] = await db.select().from(documents).where(eq(documents.id, id));
    return document || undefined;
  }

  async getDocumentsByApplication(applicationId: string): Promise<Document[]> {
    return await db.select()
      .from(documents)
      .where(eq(documents.applicationId, applicationId))
      .orderBy(desc(documents.uploadedAt));
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const [document] = await db.insert(documents)
      .values(insertDocument)
      .returning();
    return document;
  }

  async updateDocumentStatus(id: string, status: string, rejectionReason?: string): Promise<Document | undefined> {
    const updates: any = { status };
    if (status === "verified") {
      updates.verifiedAt = new Date();
    }
    if (rejectionReason) {
      updates.rejectionReason = rejectionReason;
    }
    
    const [document] = await db.update(documents)
      .set(updates)
      .where(eq(documents.id, id))
      .returning();
    return document || undefined;
  }

  async deleteDocument(id: string): Promise<boolean> {
    const result = await db.delete(documents).where(eq(documents.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }

  // Offers
  async getOffer(id: string): Promise<Offer | undefined> {
    const [offer] = await db.select().from(offers).where(eq(offers.id, id));
    return offer || undefined;
  }

  async getOffersByApplication(applicationId: string): Promise<Offer[]> {
    return await db.select()
      .from(offers)
      .where(eq(offers.applicationId, applicationId))
      .orderBy(desc(offers.createdAt));
  }

  async getFeaturedOffers(limit: number = 5): Promise<Offer[]> {
    return await db.select()
      .from(offers)
      .where(and(eq(offers.featured, true), eq(offers.status, "active")))
      .limit(limit);
  }

  async createOffer(insertOffer: InsertOffer): Promise<Offer> {
    const [offer] = await db.insert(offers)
      .values(insertOffer)
      .returning();
    return offer;
  }

  async updateOfferStatus(id: string, status: string): Promise<Offer | undefined> {
    const [offer] = await db.update(offers)
      .set({ status })
      .where(eq(offers.id, id))
      .returning();
    return offer || undefined;
  }

  // Signatures
  async getSignature(id: string): Promise<Signature | undefined> {
    const [signature] = await db.select().from(signatures).where(eq(signatures.id, id));
    return signature || undefined;
  }

  async getSignaturesByApplication(applicationId: string): Promise<Signature[]> {
    return await db.select()
      .from(signatures)
      .where(eq(signatures.applicationId, applicationId))
      .orderBy(desc(signatures.createdAt));
  }

  async createSignature(insertSignature: InsertSignature): Promise<Signature> {
    const [signature] = await db.insert(signatures)
      .values(insertSignature)
      .returning();
    return signature;
  }

  async signDocument(id: string, ipAddress?: string, userAgent?: string): Promise<Signature | undefined> {
    const updates: any = {
      signed: true,
      signedAt: new Date(),
    };
    if (ipAddress) updates.ipAddress = ipAddress;
    if (userAgent) updates.userAgent = userAgent;
    
    const [signature] = await db.update(signatures)
      .set(updates)
      .where(eq(signatures.id, id))
      .returning();
    return signature || undefined;
  }
}

export const storage = new DatabaseStorage();

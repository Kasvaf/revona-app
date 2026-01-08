import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema,
  insertApplicationSchema,
  updateApplicationSchema,
  insertDocumentSchema,
  insertOfferSchema,
  insertSignatureSchema,
} from "@shared/schema";
import { z } from "zod";
import bcrypt from "bcryptjs";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // ============================================
  // USER ROUTES
  // ============================================
  
  // Register new user
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });
      
      // Don't send password back
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create user" });
    }
  });
  
  // Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password required" });
      }
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Failed to login" });
    }
  });
  
  // Get current user (mock session for now)
  app.get("/api/auth/me", async (req, res) => {
    // For now, return mock user - will add proper session later
    const userId = req.headers["x-user-id"] as string;
    if (!userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    
    const user = await storage.getUser(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    const { password: _, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  });
  
  // Update user profile
  app.patch("/api/users/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      // Don't allow password updates through this endpoint
      delete updates.password;
      delete updates.id;
      
      const user = await storage.updateUser(id, updates);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user" });
    }
  });
  
  // ============================================
  // APPLICATION ROUTES
  // ============================================
  
  // Create new application
  app.post("/api/applications", async (req, res) => {
    try {
      const applicationData = insertApplicationSchema.parse(req.body);
      const application = await storage.createApplication(applicationData);
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create application" });
    }
  });
  
  // Get application by ID
  app.get("/api/applications/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const application = await storage.getApplication(id);
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      res.status(500).json({ message: "Failed to get application" });
    }
  });
  
  // Get applications by user
  app.get("/api/users/:userId/applications", async (req, res) => {
    try {
      const { userId } = req.params;
      const applications = await storage.getApplicationsByUser(userId);
      res.json(applications);
    } catch (error) {
      res.status(500).json({ message: "Failed to get applications" });
    }
  });
  
  // Update application
  app.patch("/api/applications/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = updateApplicationSchema.parse(req.body);
      
      const application = await storage.updateApplication(id, updates);
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update application" });
    }
  });
  
  // Submit application
  app.post("/api/applications/:id/submit", async (req, res) => {
    try {
      const { id } = req.params;
      
      const application = await storage.updateApplication(id, {
        status: "submitted",
        submittedAt: new Date(),
      });
      
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      res.json(application);
    } catch (error) {
      res.status(500).json({ message: "Failed to submit application" });
    }
  });
  
  // ============================================
  // DOCUMENT ROUTES
  // ============================================
  
  // Upload document
  app.post("/api/documents", async (req, res) => {
    try {
      const documentData = insertDocumentSchema.parse(req.body);
      const document = await storage.createDocument(documentData);
      res.json(document);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to upload document" });
    }
  });
  
  // Get documents by application
  app.get("/api/applications/:applicationId/documents", async (req, res) => {
    try {
      const { applicationId } = req.params;
      const documents = await storage.getDocumentsByApplication(applicationId);
      res.json(documents);
    } catch (error) {
      res.status(500).json({ message: "Failed to get documents" });
    }
  });
  
  // Update document status
  app.patch("/api/documents/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status, rejectionReason } = req.body;
      
      if (!status) {
        return res.status(400).json({ message: "Status is required" });
      }
      
      const document = await storage.updateDocumentStatus(id, status, rejectionReason);
      if (!document) {
        return res.status(404).json({ message: "Document not found" });
      }
      
      res.json(document);
    } catch (error) {
      res.status(500).json({ message: "Failed to update document status" });
    }
  });
  
  // Delete document
  app.delete("/api/documents/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteDocument(id);
      
      if (!success) {
        return res.status(404).json({ message: "Document not found" });
      }
      
      res.json({ message: "Document deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete document" });
    }
  });
  
  // ============================================
  // OFFER ROUTES
  // ============================================
  
  // Create offer
  app.post("/api/offers", async (req, res) => {
    try {
      const offerData = insertOfferSchema.parse(req.body);
      const offer = await storage.createOffer(offerData);
      res.json(offer);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create offer" });
    }
  });
  
  // Get offers by application
  app.get("/api/applications/:applicationId/offers", async (req, res) => {
    try {
      const { applicationId } = req.params;
      const offers = await storage.getOffersByApplication(applicationId);
      res.json(offers);
    } catch (error) {
      res.status(500).json({ message: "Failed to get offers" });
    }
  });
  
  // Get featured offers
  app.get("/api/offers/featured", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 5;
      const offers = await storage.getFeaturedOffers(limit);
      res.json(offers);
    } catch (error) {
      res.status(500).json({ message: "Failed to get featured offers" });
    }
  });
  
  // Update offer status
  app.patch("/api/offers/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({ message: "Status is required" });
      }
      
      const offer = await storage.updateOfferStatus(id, status);
      if (!offer) {
        return res.status(404).json({ message: "Offer not found" });
      }
      
      res.json(offer);
    } catch (error) {
      res.status(500).json({ message: "Failed to update offer status" });
    }
  });
  
  // ============================================
  // SIGNATURE ROUTES
  // ============================================
  
  // Create signature record
  app.post("/api/signatures", async (req, res) => {
    try {
      const signatureData = insertSignatureSchema.parse(req.body);
      const signature = await storage.createSignature(signatureData);
      res.json(signature);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create signature record" });
    }
  });
  
  // Get signatures by application
  app.get("/api/applications/:applicationId/signatures", async (req, res) => {
    try {
      const { applicationId } = req.params;
      const signatures = await storage.getSignaturesByApplication(applicationId);
      res.json(signatures);
    } catch (error) {
      res.status(500).json({ message: "Failed to get signatures" });
    }
  });
  
  // Sign document
  app.post("/api/signatures/:id/sign", async (req, res) => {
    try {
      const { id } = req.params;
      const ipAddress = req.ip;
      const userAgent = req.headers["user-agent"];
      
      const signature = await storage.signDocument(id, ipAddress, userAgent);
      if (!signature) {
        return res.status(404).json({ message: "Signature record not found" });
      }
      
      res.json(signature);
    } catch (error) {
      res.status(500).json({ message: "Failed to sign document" });
    }
  });
  
  // ============================================
  // CALCULATOR & UTILITY ROUTES
  // ============================================
  
  // Calculate mortgage
  app.post("/api/calculator/calculate", async (req, res) => {
    try {
      const { propertyValue, downPayment, interestRate, loanTerm } = req.body;
      
      if (!propertyValue || !downPayment || !interestRate || !loanTerm) {
        return res.status(400).json({ message: "Missing required parameters" });
      }
      
      const loanAmount = propertyValue - downPayment;
      const monthlyRate = interestRate / 100 / 12;
      const numberOfPayments = loanTerm * 12;
      
      let monthlyPayment;
      let totalPayment;
      let totalInterest;
      
      if (monthlyRate === 0) {
        monthlyPayment = loanAmount / numberOfPayments;
        totalPayment = loanAmount;
        totalInterest = 0;
      } else {
        monthlyPayment =
          (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
          (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
        totalPayment = monthlyPayment * numberOfPayments;
        totalInterest = totalPayment - loanAmount;
      }
      
      const ltv = (loanAmount / propertyValue) * 100;
      
      res.json({
        loanAmount,
        monthlyPayment: Math.round(monthlyPayment * 100) / 100,
        totalPayment: Math.round(totalPayment * 100) / 100,
        totalInterest: Math.round(totalInterest * 100) / 100,
        ltv: Math.round(ltv * 10) / 10,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to calculate mortgage" });
    }
  });

  return httpServer;
}

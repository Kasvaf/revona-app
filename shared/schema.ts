import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, decimal, boolean, json } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  phone: text("phone"),
  nationality: text("nationality"),
  residencyStatus: text("residency_status"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Mortgage applications table
export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  referenceNumber: text("reference_number").notNull().unique(),
  status: text("status").notNull().default("draft"), // draft, submitted, under_review, approved, rejected, completed
  
  // Property details
  propertyType: text("property_type"),
  propertyValue: decimal("property_value", { precision: 15, scale: 2 }),
  propertyLocation: text("property_location"),
  mortgageType: text("mortgage_type"), // purchase, refinance, equity
  
  // Employment details
  employmentType: text("employment_type"),
  employer: text("employer"),
  jobTitle: text("job_title"),
  yearsEmployed: text("years_employed"),
  
  // Financial details
  monthlyIncome: decimal("monthly_income", { precision: 12, scale: 2 }),
  monthlyExpenses: decimal("monthly_expenses", { precision: 12, scale: 2 }),
  existingLoans: decimal("existing_loans", { precision: 12, scale: 2 }),
  creditScore: text("credit_score"),
  
  // Loan details
  loanAmount: decimal("loan_amount", { precision: 15, scale: 2 }),
  downPayment: decimal("down_payment", { precision: 15, scale: 2 }),
  interestRate: decimal("interest_rate", { precision: 5, scale: 2 }),
  loanTerm: integer("loan_term"),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  submittedAt: timestamp("submitted_at"),
});

// Documents table
export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  applicationId: varchar("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  
  documentType: text("document_type").notNull(), // passport, emirates-id, salary-cert, bank-statements, etc.
  fileName: text("file_name").notNull(),
  fileSize: integer("file_size"),
  mimeType: text("mime_type"),
  storageUrl: text("storage_url"), // For future file storage integration
  
  status: text("status").notNull().default("uploaded"), // uploaded, verified, rejected
  rejectionReason: text("rejection_reason"),
  
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
  verifiedAt: timestamp("verified_at"),
});

// Mortgage offers table
export const offers = pgTable("offers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  applicationId: varchar("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  
  bankName: text("bank_name").notNull(),
  interestRate: decimal("interest_rate", { precision: 5, scale: 2 }).notNull(),
  rateType: text("rate_type").notNull(), // fixed, variable
  fixedPeriod: integer("fixed_period"), // in years
  loanAmount: decimal("loan_amount", { precision: 15, scale: 2 }).notNull(),
  loanTerm: integer("loan_term").notNull(), // in years
  monthlyPayment: decimal("monthly_payment", { precision: 12, scale: 2 }).notNull(),
  
  maxLtv: integer("max_ltv"), // max loan-to-value ratio
  processingFee: decimal("processing_fee", { precision: 10, scale: 2 }),
  processingFeePercent: decimal("processing_fee_percent", { precision: 5, scale: 2 }),
  
  featured: boolean("featured").default(false),
  status: text("status").notNull().default("active"), // active, accepted, rejected, expired
  
  validUntil: timestamp("valid_until"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Document signatures table
export const signatures = pgTable("signatures", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  applicationId: varchar("application_id").notNull().references(() => applications.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  
  documentName: text("document_name").notNull(),
  documentType: text("document_type").notNull(),
  
  signed: boolean("signed").default(false),
  signedAt: timestamp("signed_at"),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  applications: many(applications),
  documents: many(documents),
  signatures: many(signatures),
}));

export const applicationsRelations = relations(applications, ({ one, many }) => ({
  user: one(users, {
    fields: [applications.userId],
    references: [users.id],
  }),
  documents: many(documents),
  offers: many(offers),
  signatures: many(signatures),
}));

export const documentsRelations = relations(documents, ({ one }) => ({
  application: one(applications, {
    fields: [documents.applicationId],
    references: [applications.id],
  }),
  user: one(users, {
    fields: [documents.userId],
    references: [users.id],
  }),
}));

export const offersRelations = relations(offers, ({ one }) => ({
  application: one(applications, {
    fields: [offers.applicationId],
    references: [applications.id],
  }),
}));

export const signaturesRelations = relations(signatures, ({ one }) => ({
  application: one(applications, {
    fields: [signatures.applicationId],
    references: [applications.id],
  }),
  user: one(users, {
    fields: [signatures.userId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertApplicationSchema = createInsertSchema(applications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  submittedAt: true,
  referenceNumber: true,
});

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  uploadedAt: true,
  verifiedAt: true,
});

export const insertOfferSchema = createInsertSchema(offers).omit({
  id: true,
  createdAt: true,
});

export const insertSignatureSchema = createInsertSchema(signatures).omit({
  id: true,
  createdAt: true,
  signedAt: true,
});

// Update schemas
export const updateApplicationSchema = insertApplicationSchema.partial();
export const updateDocumentSchema = insertDocumentSchema.partial();

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applications.$inferSelect;
export type UpdateApplication = z.infer<typeof updateApplicationSchema>;

export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;

export type InsertOffer = z.infer<typeof insertOfferSchema>;
export type Offer = typeof offers.$inferSelect;

export type InsertSignature = z.infer<typeof insertSignatureSchema>;
export type Signature = typeof signatures.$inferSelect;

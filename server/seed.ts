import { db } from "./db";
import { offers, users, applications } from "@shared/schema";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("Seeding database...");

  try {
    const hashedPassword = await bcrypt.hash("password123", 10);
    
    let testUser = await db.query.users.findFirst({
      where: (users, { eq }) => eq(users.email, "test@revona.ai"),
    });

    if (!testUser) {
      [testUser] = await db.insert(users)
        .values({
          email: "test@revona.ai",
          password: hashedPassword,
          firstName: "Test",
          lastName: "User",
          phone: "+971501234567",
          nationality: "United Arab Emirates",
          residencyStatus: "resident",
        })
        .returning();
      console.log("✓ Test user created (email: test@revona.ai, password: password123)");
    } else {
      console.log("✓ Test user already exists (email: test@revona.ai, password: password123)");
    }

    const [testApp] = await db.insert(applications)
      .values({
        userId: testUser.id,
        referenceNumber: "REV-2026-SAMPLE",
        status: "draft",
        propertyType: "apartment",
        propertyValue: "2000000",
        propertyLocation: "Dubai Marina",
        mortgageType: "purchase",
        employmentType: "salaried",
        monthlyIncome: "30000",
        loanAmount: "1600000",
        downPayment: "400000",
        interestRate: "4.00",
        loanTerm: 25,
      })
      .onConflictDoNothing()
      .returning();

    console.log("✓ Sample application created");

    const applicationId = testApp?.id || "sample-app-1";
    
    const sampleOffers = [
      {
        applicationId,
        bankName: "Emirates NBD",
        interestRate: "3.99",
        rateType: "fixed",
        fixedPeriod: 3,
        loanAmount: "1600000",
        loanTerm: 25,
        monthlyPayment: "8400",
        maxLtv: 80,
        processingFee: "16000",
        processingFeePercent: "1.00",
        featured: true,
        status: "active",
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      {
        applicationId,
        bankName: "Abu Dhabi Commercial Bank (ADCB)",
        interestRate: "4.15",
        rateType: "variable",
        fixedPeriod: null,
        loanAmount: "1500000",
        loanTerm: 25,
        monthlyPayment: "8100",
        maxLtv: 75,
        processingFee: "11250",
        processingFeePercent: "0.75",
        featured: true,
        status: "active",
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      {
        applicationId,
        bankName: "Mashreq Bank",
        interestRate: "4.25",
        rateType: "fixed",
        fixedPeriod: 5,
        loanAmount: "1600000",
        loanTerm: 25,
        monthlyPayment: "8600",
        maxLtv: 80,
        processingFee: "16000",
        processingFeePercent: "1.00",
        featured: true,
        status: "active",
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      {
        applicationId,
        bankName: "Dubai Islamic Bank",
        interestRate: "4.35",
        rateType: "fixed",
        fixedPeriod: 3,
        loanAmount: "1600000",
        loanTerm: 20,
        monthlyPayment: "9800",
        maxLtv: 75,
        processingFee: "12000",
        processingFeePercent: "0.75",
        featured: true,
        status: "active",
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      {
        applicationId,
        bankName: "First Abu Dhabi Bank (FAB)",
        interestRate: "4.10",
        rateType: "variable",
        fixedPeriod: null,
        loanAmount: "1700000",
        loanTerm: 25,
        monthlyPayment: "9100",
        maxLtv: 80,
        processingFee: "17000",
        processingFeePercent: "1.00",
        featured: true,
        status: "active",
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    ];

    for (const offer of sampleOffers) {
      await db.insert(offers).values(offer).onConflictDoNothing();
    }

    console.log(`✓ ${sampleOffers.length} featured mortgage offers created`);
    console.log("\nSeed completed successfully!");
    console.log("\nYou can now:");
    console.log("1. Login with: test@revona.ai / password123");
    console.log("2. View featured offers on the home page");
    console.log("3. Create a new mortgage application");
    
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("\nExiting...");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });

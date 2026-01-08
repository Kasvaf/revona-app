import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PenTool, FileText, Check, Clock, Shield, Download, Eye, ChevronRight, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Layout } from "@/components/layout/Layout";

interface SigningDocument {
  id: string;
  name: string;
  description: string;
  pages: number;
  signed: boolean;
}

const documents: SigningDocument[] = [
  { id: "mortgage-agreement", name: "Mortgage Agreement", description: "Primary mortgage terms and conditions", pages: 12, signed: false },
  { id: "property-valuation", name: "Property Valuation Acceptance", description: "Acknowledgment of property valuation", pages: 3, signed: false },
  { id: "insurance-disclosure", name: "Insurance Disclosure", description: "Life and property insurance requirements", pages: 5, signed: false },
  { id: "bank-authorization", name: "Bank Authorization", description: "Authorization for salary transfer", pages: 2, signed: false },
  { id: "final-declaration", name: "Final Declaration", description: "Confirmation of all provided information", pages: 1, signed: false },
];

const offerDetails = {
  bank: "Emirates NBD",
  rate: "3.99%",
  term: "25 years",
  amount: "AED 1,600,000",
  monthlyPayment: "AED 8,434",
  processingFee: "AED 16,000",
  approvalDate: "January 8, 2026",
  expiryDate: "February 8, 2026",
};

export default function Signing() {
  const [signedDocs, setSignedDocs] = useState<Set<string>>(new Set());
  const [currentDoc, setCurrentDoc] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [confirmations, setConfirmations] = useState({
    terms: false,
    accuracy: false,
    consent: false,
  });

  const allSigned = signedDocs.size === documents.length;
  const allConfirmed = Object.values(confirmations).every(Boolean);
  const progress = (signedDocs.size / documents.length) * 100;

  const handleSign = (docId: string) => {
    setSignedDocs((prev) => new Set(Array.from(prev).concat(docId)));
    setCurrentDoc(null);
  };

  const handleFinalSubmit = () => {
    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center py-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-lg px-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8 glow"
            >
              <CheckCircle2 className="w-12 h-12 text-primary" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4" data-testid="text-success-title">
                Congratulations!
              </h1>
              <p className="text-muted-foreground mb-8">
                Your mortgage application has been successfully submitted and all documents have been digitally signed.
              </p>

              <Card className="glass gradient-border mb-8 text-left">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Application Reference</p>
                      <p className="text-sm text-muted-foreground">REV-2026-001234</p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bank</span>
                      <span className="font-medium">{offerDetails.bank}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Loan Amount</span>
                      <span className="font-medium">{offerDetails.amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monthly Payment</span>
                      <span className="font-medium text-primary">{offerDetails.monthlyPayment}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Next Steps</span>
                      <span className="font-medium">Bank Verification</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Our team will contact you within 24-48 hours to guide you through the next steps.
                </p>
                <Link href="/">
                  <Button className="bg-primary hover:bg-primary/90 gap-2" data-testid="button-back-home">
                    Back to Home
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6 glow-sm">
              <PenTool className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4" data-testid="text-signing-title">
              Digital Signing
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Review and sign your mortgage documents to complete your application
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 space-y-6"
            >
              <Card className="glass gradient-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="font-display">Documents to Sign</CardTitle>
                      <CardDescription>
                        {signedDocs.size} of {documents.length} documents signed
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary" data-testid="value-signing-progress">{Math.round(progress)}%</p>
                    </div>
                  </div>
                  <Progress value={progress} className="h-2 mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                  {documents.map((doc, i) => {
                    const isSigned = signedDocs.has(doc.id);
                    return (
                      <motion.div
                        key={doc.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                      >
                        <Card
                          className={`transition-all ${
                            isSigned ? "bg-primary/5 border-primary/20" : "glass hover:bg-white/5"
                          }`}
                          data-testid={`card-signing-doc-${doc.id}`}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center gap-4">
                              <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                  isSigned ? "bg-primary/20" : "bg-muted"
                                }`}
                              >
                                {isSigned ? (
                                  <Check className="w-6 h-6 text-primary" />
                                ) : (
                                  <FileText className="w-6 h-6 text-muted-foreground" />
                                )}
                              </div>

                              <div className="flex-1 min-w-0">
                                <h3 className="font-medium">{doc.name}</h3>
                                <p className="text-sm text-muted-foreground">{doc.description}</p>
                                <p className="text-xs text-muted-foreground mt-1">{doc.pages} pages</p>
                              </div>

                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-9 w-9"
                                  data-testid={`button-preview-${doc.id}`}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-9 w-9"
                                  data-testid={`button-download-${doc.id}`}
                                >
                                  <Download className="w-4 h-4" />
                                </Button>
                                {isSigned ? (
                                  <span className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary font-medium">
                                    Signed
                                  </span>
                                ) : (
                                  <Button
                                    size="sm"
                                    className="bg-primary hover:bg-primary/90 gap-2"
                                    onClick={() => handleSign(doc.id)}
                                    data-testid={`button-sign-${doc.id}`}
                                  >
                                    <PenTool className="w-3 h-3" />
                                    Sign
                                  </Button>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </CardContent>
              </Card>

              {allSigned && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="glass gradient-border">
                    <CardHeader>
                      <CardTitle className="font-display text-lg">Final Confirmations</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="terms"
                          checked={confirmations.terms}
                          onCheckedChange={(checked) =>
                            setConfirmations((prev) => ({ ...prev, terms: checked === true }))
                          }
                          data-testid="checkbox-final-terms"
                        />
                        <Label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                          I have read and understood all the terms and conditions of the mortgage agreement.
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="accuracy"
                          checked={confirmations.accuracy}
                          onCheckedChange={(checked) =>
                            setConfirmations((prev) => ({ ...prev, accuracy: checked === true }))
                          }
                          data-testid="checkbox-final-accuracy"
                        />
                        <Label htmlFor="accuracy" className="text-sm text-muted-foreground cursor-pointer">
                          I confirm that all information provided in my application is true and accurate.
                        </Label>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="consent"
                          checked={confirmations.consent}
                          onCheckedChange={(checked) =>
                            setConfirmations((prev) => ({ ...prev, consent: checked === true }))
                          }
                          data-testid="checkbox-final-consent"
                        />
                        <Label htmlFor="consent" className="text-sm text-muted-foreground cursor-pointer">
                          I consent to proceed with the mortgage and authorize the bank to process my application.
                        </Label>
                      </div>

                      <Button
                        className="w-full bg-primary hover:bg-primary/90 gap-2 mt-4"
                        size="lg"
                        disabled={!allConfirmed}
                        onClick={handleFinalSubmit}
                        data-testid="button-complete-signing"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        Complete & Submit Application
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <Card className="glass-strong gradient-border glow">
                <CardHeader>
                  <CardTitle className="font-display text-lg">Your Offer</CardTitle>
                  <CardDescription>Pre-approved mortgage details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground mb-1">Monthly Payment</p>
                    <p className="text-4xl font-bold gradient-text" data-testid="value-offer-monthly">
                      {offerDetails.monthlyPayment}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between p-3 rounded-lg bg-white/5">
                      <span className="text-muted-foreground">Bank</span>
                      <span className="font-medium">{offerDetails.bank}</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-white/5">
                      <span className="text-muted-foreground">Interest Rate</span>
                      <span className="font-medium text-primary">{offerDetails.rate}</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-white/5">
                      <span className="text-muted-foreground">Loan Amount</span>
                      <span className="font-medium">{offerDetails.amount}</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-white/5">
                      <span className="text-muted-foreground">Term</span>
                      <span className="font-medium">{offerDetails.term}</span>
                    </div>
                    <div className="flex justify-between p-3 rounded-lg bg-white/5">
                      <span className="text-muted-foreground">Processing Fee</span>
                      <span className="font-medium">{offerDetails.processingFee}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-amber-500" />
                    <div>
                      <p className="text-sm font-medium">Offer Valid Until</p>
                      <p className="text-xs text-muted-foreground">{offerDetails.expiryDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Secure Digital Signing</p>
                      <p className="text-xs text-muted-foreground">256-bit encryption</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {!allSigned && (
                <Card className="bg-amber-500/10 border-amber-500/20">
                  <CardContent className="p-4 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Action Required</p>
                      <p className="text-xs text-muted-foreground">
                        Please sign all {documents.length - signedDocs.size} remaining document(s) to proceed.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

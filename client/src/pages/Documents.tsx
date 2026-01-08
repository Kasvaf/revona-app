import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Upload, Check, AlertCircle, X, Eye, Download, ChevronRight, Shield } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Layout } from "@/components/layout/Layout";

interface Document {
  id: string;
  name: string;
  description: string;
  required: boolean;
  status: "pending" | "uploaded" | "verified" | "rejected";
  fileName?: string;
  uploadedAt?: string;
}

const initialDocuments: Document[] = [
  { id: "passport", name: "Passport Copy", description: "Clear copy of your valid passport", required: true, status: "pending" },
  { id: "emirates-id", name: "Emirates ID", description: "Front and back of your Emirates ID", required: true, status: "pending" },
  { id: "salary-cert", name: "Salary Certificate", description: "Recent salary certificate from employer", required: true, status: "pending" },
  { id: "bank-statements", name: "Bank Statements", description: "Last 6 months bank statements", required: true, status: "pending" },
  { id: "property-docs", name: "Property Documents", description: "Title deed or sales agreement", required: true, status: "pending" },
  { id: "noc", name: "NOC Letter", description: "No objection certificate from employer", required: false, status: "pending" },
  { id: "additional", name: "Additional Income Proof", description: "Rental income, investments, etc.", required: false, status: "pending" },
];

export default function Documents() {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [dragOver, setDragOver] = useState<string | null>(null);

  const uploadedCount = documents.filter((d) => d.status !== "pending").length;
  const requiredCount = documents.filter((d) => d.required).length;
  const completedRequired = documents.filter((d) => d.required && d.status !== "pending").length;
  const progress = (uploadedCount / documents.length) * 100;

  const handleUpload = (docId: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              status: "uploaded",
              fileName: `${doc.name.toLowerCase().replace(/\s/g, "-")}.pdf`,
              uploadedAt: new Date().toLocaleString(),
            }
          : doc
      )
    );
  };

  const handleRemove = (docId: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? { ...doc, status: "pending", fileName: undefined, uploadedAt: undefined }
          : doc
      )
    );
  };

  const getStatusColor = (status: Document["status"]) => {
    switch (status) {
      case "verified": return "text-green-500";
      case "uploaded": return "text-amber-500";
      case "rejected": return "text-red-500";
      default: return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: Document["status"]) => {
    switch (status) {
      case "verified": return <Check className="w-5 h-5" />;
      case "uploaded": return <AlertCircle className="w-5 h-5" />;
      case "rejected": return <X className="w-5 h-5" />;
      default: return <Upload className="w-5 h-5" />;
    }
  };

  return (
    <Layout>
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6 glow-sm">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4" data-testid="text-documents-title">
              Document Upload
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Upload the required documents to proceed with your mortgage application
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="glass gradient-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">Upload Progress</h3>
                    <p className="text-sm text-muted-foreground">
                      {uploadedCount} of {documents.length} documents uploaded
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary" data-testid="value-progress">{Math.round(progress)}%</p>
                    <p className="text-xs text-muted-foreground">
                      {completedRequired}/{requiredCount} required
                    </p>
                  </div>
                </div>
                <Progress value={progress} className="h-2" />
              </CardContent>
            </Card>
          </motion.div>

          <div className="space-y-4">
            <AnimatePresence>
              {documents.map((doc, i) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Card
                    className={`glass transition-all ${
                      dragOver === doc.id ? "ring-2 ring-primary bg-primary/5" : ""
                    }`}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(doc.id);
                    }}
                    onDragLeave={() => setDragOver(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragOver(null);
                      handleUpload(doc.id);
                    }}
                    data-testid={`card-document-${doc.id}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            doc.status === "pending"
                              ? "bg-muted"
                              : doc.status === "verified"
                              ? "bg-green-500/10"
                              : doc.status === "uploaded"
                              ? "bg-amber-500/10"
                              : "bg-red-500/10"
                          }`}
                        >
                          <span className={getStatusColor(doc.status)}>
                            {getStatusIcon(doc.status)}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium truncate">{doc.name}</h3>
                            {doc.required && (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                                Required
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {doc.status === "pending" ? doc.description : doc.fileName}
                          </p>
                          {doc.uploadedAt && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Uploaded: {doc.uploadedAt}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {doc.status === "pending" ? (
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-2"
                              onClick={() => handleUpload(doc.id)}
                              data-testid={`button-upload-${doc.id}`}
                            >
                              <Upload className="w-4 h-4" />
                              Upload
                            </Button>
                          ) : (
                            <>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                data-testid={`button-view-${doc.id}`}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                data-testid={`button-download-${doc.id}`}
                              >
                                <Download className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive"
                                onClick={() => handleRemove(doc.id)}
                                data-testid={`button-remove-${doc.id}`}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 space-y-4"
          >
            <Card className="glass">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Your documents are secure</p>
                  <p className="text-xs text-muted-foreground">
                    All files are encrypted and stored securely in compliance with UAE regulations
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Link href="/calculator" className="flex-1">
                <Button variant="outline" className="w-full">
                  Back to Calculator
                </Button>
              </Link>
              <Link href="/application" className="flex-1">
                <Button
                  className="w-full bg-primary hover:bg-primary/90 gap-2"
                  disabled={completedRequired < requiredCount}
                  data-testid="button-continue-application"
                >
                  Continue Application
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}

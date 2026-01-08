import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Building2, Briefcase, CreditCard, FileCheck, ChevronRight, ChevronLeft, Check, AlertCircle, Loader2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Layout } from "@/components/layout/Layout";
import { applications } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Property Details", icon: Building2 },
  { id: 3, title: "Employment", icon: Briefcase },
  { id: 4, title: "Financial", icon: CreditCard },
  { id: 5, title: "Review", icon: FileCheck },
];

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  nationality: string;
  residencyStatus: string;
  propertyType: string;
  propertyValue: string;
  propertyLocation: string;
  mortgageType: string;
  employmentType: string;
  employer: string;
  jobTitle: string;
  yearsEmployed: string;
  monthlyIncome: string;
  monthlyExpenses: string;
  existingLoans: string;
  creditScore: string;
}

export default function Application() {
  const [currentStep, setCurrentStep] = useState(1);
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, navigate] = useLocation();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    nationality: "",
    residencyStatus: "resident",
    propertyType: "",
    propertyValue: "",
    propertyLocation: "",
    mortgageType: "purchase",
    employmentType: "salaried",
    employer: "",
    jobTitle: "",
    yearsEmployed: "",
    monthlyIncome: "",
    monthlyExpenses: "",
    existingLoans: "",
    creditScore: "",
  });

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const saveApplication = async () => {
    try {
      const userId = localStorage.getItem("userId") || "temp-user-id";
      
      const applicationData = {
        userId,
        status: "draft",
        propertyType: formData.propertyType || null,
        propertyValue: formData.propertyValue ? formData.propertyValue : null,
        propertyLocation: formData.propertyLocation || null,
        mortgageType: formData.mortgageType || null,
        employmentType: formData.employmentType || null,
        employer: formData.employer || null,
        jobTitle: formData.jobTitle || null,
        yearsEmployed: formData.yearsEmployed || null,
        monthlyIncome: formData.monthlyIncome ? formData.monthlyIncome : null,
        monthlyExpenses: formData.monthlyExpenses ? formData.monthlyExpenses : null,
        existingLoans: formData.existingLoans ? formData.existingLoans : null,
        creditScore: formData.creditScore || null,
        loanAmount: null,
        downPayment: null,
        interestRate: null,
        loanTerm: null,
      };

      if (applicationId) {
        await applications.update(applicationId, applicationData);
      } else {
        const app = await applications.create(applicationData) as any;
        setApplicationId(app.id);
        toast({
          title: "Application saved",
          description: `Reference number: ${app.referenceNumber}`,
        });
      }
    } catch (error: any) {
      console.error("Failed to save application:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to save application",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async () => {
    if (!applicationId) {
      await saveApplication();
    }
    
    if (applicationId) {
      setIsSubmitting(true);
      try {
        await applications.submit(applicationId);
        toast({
          title: "Application submitted!",
          description: "We'll review your application and get back to you soon.",
        });
        navigate("/profile");
      } catch (error: any) {
        toast({
          title: "Error",
          description: error.message || "Failed to submit application",
          variant: "destructive",
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                  placeholder="Enter your first name"
                  data-testid="input-first-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                  placeholder="Enter your last name"
                  data-testid="input-last-name"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="you@example.com"
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="+971 XX XXX XXXX"
                data-testid="input-phone"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nationality">Nationality</Label>
              <Select value={formData.nationality} onValueChange={(v) => updateField("nationality", v)}>
                <SelectTrigger data-testid="select-nationality">
                  <SelectValue placeholder="Select nationality" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="uae">UAE National</SelectItem>
                  <SelectItem value="gcc">GCC National</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="india">India</SelectItem>
                  <SelectItem value="pakistan">Pakistan</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Residency Status</Label>
              <RadioGroup
                value={formData.residencyStatus}
                onValueChange={(v) => updateField("residencyStatus", v)}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="resident" id="resident" data-testid="radio-resident" />
                  <Label htmlFor="resident" className="cursor-pointer">UAE Resident</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="non-resident" id="non-resident" data-testid="radio-non-resident" />
                  <Label htmlFor="non-resident" className="cursor-pointer">Non-Resident</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Property Type</Label>
              <RadioGroup
                value={formData.propertyType}
                onValueChange={(v) => updateField("propertyType", v)}
                className="grid sm:grid-cols-2 gap-4"
              >
                {[
                  { value: "apartment", label: "Apartment" },
                  { value: "villa", label: "Villa" },
                  { value: "townhouse", label: "Townhouse" },
                  { value: "penthouse", label: "Penthouse" },
                ].map((type) => (
                  <div key={type.value} className="flex items-center space-x-2 p-4 rounded-lg border border-white/10 hover:bg-white/5 transition-colors">
                    <RadioGroupItem value={type.value} id={type.value} data-testid={`radio-${type.value}`} />
                    <Label htmlFor={type.value} className="cursor-pointer flex-1">{type.label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="propertyValue">Property Value (AED)</Label>
              <Input
                id="propertyValue"
                type="number"
                value={formData.propertyValue}
                onChange={(e) => updateField("propertyValue", e.target.value)}
                placeholder="2,000,000"
                data-testid="input-property-value"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="propertyLocation">Property Location</Label>
              <Select value={formData.propertyLocation} onValueChange={(v) => updateField("propertyLocation", v)}>
                <SelectTrigger data-testid="select-property-location">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dubai-marina">Dubai Marina</SelectItem>
                  <SelectItem value="downtown">Downtown Dubai</SelectItem>
                  <SelectItem value="palm-jumeirah">Palm Jumeirah</SelectItem>
                  <SelectItem value="jbr">JBR</SelectItem>
                  <SelectItem value="business-bay">Business Bay</SelectItem>
                  <SelectItem value="jvc">JVC</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Mortgage Type</Label>
              <RadioGroup
                value={formData.mortgageType}
                onValueChange={(v) => updateField("mortgageType", v)}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="purchase" id="purchase" data-testid="radio-purchase" />
                  <Label htmlFor="purchase" className="cursor-pointer">New Purchase</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="refinance" id="refinance" data-testid="radio-refinance" />
                  <Label htmlFor="refinance" className="cursor-pointer">Refinance</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="equity" id="equity" data-testid="radio-equity" />
                  <Label htmlFor="equity" className="cursor-pointer">Equity Release</Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Employment Type</Label>
              <RadioGroup
                value={formData.employmentType}
                onValueChange={(v) => updateField("employmentType", v)}
                className="grid sm:grid-cols-3 gap-4"
              >
                {[
                  { value: "salaried", label: "Salaried" },
                  { value: "self-employed", label: "Self-Employed" },
                  { value: "business-owner", label: "Business Owner" },
                ].map((type) => (
                  <div key={type.value} className="flex items-center space-x-2 p-4 rounded-lg border border-white/10 hover:bg-white/5 transition-colors">
                    <RadioGroupItem value={type.value} id={type.value} data-testid={`radio-${type.value}`} />
                    <Label htmlFor={type.value} className="cursor-pointer">{type.label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="employer">Employer / Company Name</Label>
              <Input
                id="employer"
                value={formData.employer}
                onChange={(e) => updateField("employer", e.target.value)}
                placeholder="Company name"
                data-testid="input-employer"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="jobTitle">Job Title</Label>
                <Input
                  id="jobTitle"
                  value={formData.jobTitle}
                  onChange={(e) => updateField("jobTitle", e.target.value)}
                  placeholder="Your job title"
                  data-testid="input-job-title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearsEmployed">Years Employed</Label>
                <Select value={formData.yearsEmployed} onValueChange={(v) => updateField("yearsEmployed", v)}>
                  <SelectTrigger data-testid="select-years-employed">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0-1">Less than 1 year</SelectItem>
                    <SelectItem value="1-2">1-2 years</SelectItem>
                    <SelectItem value="2-5">2-5 years</SelectItem>
                    <SelectItem value="5+">5+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="monthlyIncome">Monthly Income (AED)</Label>
                <Input
                  id="monthlyIncome"
                  type="number"
                  value={formData.monthlyIncome}
                  onChange={(e) => updateField("monthlyIncome", e.target.value)}
                  placeholder="50,000"
                  data-testid="input-monthly-income"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="monthlyExpenses">Monthly Expenses (AED)</Label>
                <Input
                  id="monthlyExpenses"
                  type="number"
                  value={formData.monthlyExpenses}
                  onChange={(e) => updateField("monthlyExpenses", e.target.value)}
                  placeholder="15,000"
                  data-testid="input-monthly-expenses"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="existingLoans">Existing Loan Commitments (AED/month)</Label>
              <Input
                id="existingLoans"
                type="number"
                value={formData.existingLoans}
                onChange={(e) => updateField("existingLoans", e.target.value)}
                placeholder="0"
                data-testid="input-existing-loans"
              />
            </div>

            <div className="space-y-2">
              <Label>Credit Score Range</Label>
              <Select value={formData.creditScore} onValueChange={(v) => updateField("creditScore", v)}>
                <SelectTrigger data-testid="select-credit-score">
                  <SelectValue placeholder="Select your credit score range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excellent">Excellent (750+)</SelectItem>
                  <SelectItem value="good">Good (700-749)</SelectItem>
                  <SelectItem value="fair">Fair (650-699)</SelectItem>
                  <SelectItem value="poor">Poor (below 650)</SelectItem>
                  <SelectItem value="unknown">I don't know</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Debt-to-Income Ratio</p>
                  <p className="text-xs text-muted-foreground">
                    UAE banks typically require your total monthly debt payments (including the new mortgage) to be less than 50% of your monthly income.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="glass">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Personal Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name</span>
                    <span>{formData.firstName} {formData.lastName || "-"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email</span>
                    <span>{formData.email || "-"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone</span>
                    <span>{formData.phone || "-"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status</span>
                    <span className="capitalize">{formData.residencyStatus}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    Property Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type</span>
                    <span className="capitalize">{formData.propertyType || "-"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Value</span>
                    <span>AED {formData.propertyValue ? parseInt(formData.propertyValue).toLocaleString() : "-"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location</span>
                    <span className="capitalize">{formData.propertyLocation?.replace("-", " ") || "-"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mortgage Type</span>
                    <span className="capitalize">{formData.mortgageType}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-primary" />
                    Employment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Type</span>
                    <span className="capitalize">{formData.employmentType.replace("-", " ")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Employer</span>
                    <span>{formData.employer || "-"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Job Title</span>
                    <span>{formData.jobTitle || "-"}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-primary" />
                    Financial
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monthly Income</span>
                    <span>AED {formData.monthlyIncome ? parseInt(formData.monthlyIncome).toLocaleString() : "-"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Expenses</span>
                    <span>AED {formData.monthlyExpenses ? parseInt(formData.monthlyExpenses).toLocaleString() : "-"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Credit Score</span>
                    <span className="capitalize">{formData.creditScore || "-"}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox id="terms" data-testid="checkbox-terms" />
                <Label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                  I confirm that all information provided is accurate and I authorize Revona to share my details with partner banks for mortgage offers.
                </Label>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox id="consent" data-testid="checkbox-consent" />
                <Label htmlFor="consent" className="text-sm text-muted-foreground cursor-pointer">
                  I consent to receiving communications about my mortgage application via email and phone.
                </Label>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4" data-testid="text-application-title">
              Mortgage Application
            </h1>
            <p className="text-muted-foreground">
              Complete your application to receive personalized mortgage offers
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between relative">
              {steps.map((step, i) => (
                <div
                  key={step.id}
                  className="flex flex-col items-center relative z-10"
                >
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all ${
                      currentStep === step.id
                        ? "bg-primary text-primary-foreground glow-sm"
                        : currentStep > step.id
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                    data-testid={`step-indicator-${step.id}`}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span className={`text-xs mt-2 hidden sm:block ${
                    currentStep === step.id ? "text-foreground font-medium" : "text-muted-foreground"
                  }`}>
                    {step.title}
                  </span>
                </div>
              ))}
              <div className="absolute top-5 sm:top-6 left-0 right-0 h-[2px] bg-muted -z-0">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                />
              </div>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="glass gradient-border">
                <CardHeader>
                  <CardTitle className="font-display flex items-center gap-2">
                    {(() => {
                      const StepIcon = steps[currentStep - 1].icon;
                      return <StepIcon className="w-5 h-5 text-primary" />;
                    })()}
                    {steps[currentStep - 1].title}
                  </CardTitle>
                  <CardDescription>
                    Step {currentStep} of {steps.length}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {renderStepContent()}
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-between mt-6"
          >
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="gap-2"
              data-testid="button-previous"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>

            {currentStep < steps.length ? (
              <Button
                onClick={async () => {
                  await saveApplication();
                  nextStep();
                }}
                className="bg-primary hover:bg-primary/90 gap-2"
                data-testid="button-next"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="bg-primary hover:bg-primary/90 gap-2" 
                data-testid="button-submit"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Application
                    <Check className="w-4 h-4" />
                  </>
                )}
              </Button>
            )}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator as CalcIcon, Home, Percent, Clock, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Calculator() {
  const [propertyValue, setPropertyValue] = useState(2000000);
  const [downPayment, setDownPayment] = useState(400000);
  const [interestRate, setInterestRate] = useState(4.5);
  const [loanTerm, setLoanTerm] = useState(25);

  const loanAmount = propertyValue - downPayment;
  const ltv = ((loanAmount / propertyValue) * 100).toFixed(1);

  const calculation = useMemo(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      return {
        monthlyPayment: principal / numberOfPayments,
        totalPayment: principal,
        totalInterest: 0,
      };
    }

    const monthlyPayment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - principal;

    return {
      monthlyPayment,
      totalPayment,
      totalInterest,
    };
  }, [loanAmount, interestRate, loanTerm]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-AE", {
      style: "currency",
      currency: "AED",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <Layout>
      <div className="min-h-screen py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-6 glow-sm">
              <CalcIcon className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4" data-testid="text-calculator-title">
              Mortgage Calculator
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Calculate your monthly payments and see how much you could borrow
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-3"
            >
              <Card className="glass gradient-border">
                <CardHeader>
                  <CardTitle className="font-display flex items-center gap-2">
                    <Home className="w-5 h-5 text-primary" />
                    Property Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-medium">Property Value</label>
                      <span className="text-lg font-bold text-primary" data-testid="value-property-value">
                        {formatCurrency(propertyValue)}
                      </span>
                    </div>
                    <Slider
                      value={[propertyValue]}
                      onValueChange={(v) => setPropertyValue(v[0])}
                      min={500000}
                      max={20000000}
                      step={50000}
                      className="w-full"
                      data-testid="slider-property-value"
                    />
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                      <span>AED 500K</span>
                      <span>AED 20M</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-medium">Down Payment</label>
                      <div className="text-right">
                        <span className="text-lg font-bold text-primary" data-testid="value-down-payment">
                          {formatCurrency(downPayment)}
                        </span>
                        <span className="text-xs text-muted-foreground ml-2">
                          ({((downPayment / propertyValue) * 100).toFixed(0)}%)
                        </span>
                      </div>
                    </div>
                    <Slider
                      value={[downPayment]}
                      onValueChange={(v) => setDownPayment(v[0])}
                      min={propertyValue * 0.2}
                      max={propertyValue * 0.8}
                      step={10000}
                      className="w-full"
                      data-testid="slider-down-payment"
                    />
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                      <span>20%</span>
                      <span>80%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-medium">Interest Rate</label>
                      <span className="text-lg font-bold text-primary" data-testid="value-interest-rate">
                        {interestRate.toFixed(2)}%
                      </span>
                    </div>
                    <Slider
                      value={[interestRate]}
                      onValueChange={(v) => setInterestRate(v[0])}
                      min={2}
                      max={8}
                      step={0.05}
                      className="w-full"
                      data-testid="slider-interest-rate"
                    />
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                      <span>2%</span>
                      <span>8%</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-medium">Loan Term</label>
                      <span className="text-lg font-bold text-primary" data-testid="value-loan-term">
                        {loanTerm} years
                      </span>
                    </div>
                    <Slider
                      value={[loanTerm]}
                      onValueChange={(v) => setLoanTerm(v[0])}
                      min={5}
                      max={25}
                      step={1}
                      className="w-full"
                      data-testid="slider-loan-term"
                    />
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                      <span>5 years</span>
                      <span>25 years</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              <Card className="glass-strong gradient-border glow">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <p className="text-sm text-muted-foreground mb-2">Monthly Payment</p>
                    <p className="text-4xl font-bold gradient-text" data-testid="value-monthly-payment">
                      {formatCurrency(calculation.monthlyPayment)}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <div className="flex items-center gap-2">
                        <Home className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Loan Amount</span>
                      </div>
                      <span className="font-semibold" data-testid="value-loan-amount">{formatCurrency(loanAmount)}</span>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <div className="flex items-center gap-2">
                        <Percent className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">LTV Ratio</span>
                      </div>
                      <span className="font-semibold" data-testid="value-ltv">{ltv}%</span>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Total Interest</span>
                      </div>
                      <span className="font-semibold" data-testid="value-total-interest">
                        {formatCurrency(calculation.totalInterest)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Total Payment</span>
                      </div>
                      <span className="font-semibold" data-testid="value-total-payment">
                        {formatCurrency(calculation.totalPayment)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardContent className="p-6">
                  <Tabs defaultValue="breakdown" className="w-full">
                    <TabsList className="w-full bg-white/5">
                      <TabsTrigger value="breakdown" className="flex-1" data-testid="tab-breakdown">Breakdown</TabsTrigger>
                      <TabsTrigger value="schedule" className="flex-1" data-testid="tab-schedule">Schedule</TabsTrigger>
                    </TabsList>
                    <TabsContent value="breakdown" className="mt-4">
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Principal</span>
                            <span>{((loanAmount / calculation.totalPayment) * 100).toFixed(1)}%</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${(loanAmount / calculation.totalPayment) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Interest</span>
                            <span>{((calculation.totalInterest / calculation.totalPayment) * 100).toFixed(1)}%</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-amber-500 rounded-full"
                              style={{ width: `${(calculation.totalInterest / calculation.totalPayment) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="schedule" className="mt-4">
                      <div className="space-y-2 max-h-[200px] overflow-y-auto">
                        {[1, 5, 10, 15, 20, 25].filter(y => y <= loanTerm).map((year) => {
                          const paidAmount = calculation.monthlyPayment * year * 12;
                          const remainingBalance = Math.max(0, calculation.totalPayment - paidAmount);
                          return (
                            <div key={year} className="flex items-center justify-between p-2 rounded bg-white/5 text-sm">
                              <span className="text-muted-foreground">Year {year}</span>
                              <span className="font-medium">{formatCurrency(Math.max(0, loanAmount - (paidAmount * (loanAmount / calculation.totalPayment))))}</span>
                            </div>
                          );
                        })}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              <Link href="/application">
                <Button className="w-full bg-primary hover:bg-primary/90 gap-2" size="lg" data-testid="button-apply-now">
                  Apply for This Mortgage
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

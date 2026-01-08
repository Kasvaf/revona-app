import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Building2, Users, TrendingUp, Shield, ChevronRight, Percent, Clock, CheckCircle2, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";

const mortgageTypes = [
  {
    id: "resident",
    title: "Resident Mortgage",
    description: "Home Loans For UAE Residents",
    icon: Users,
    rate: "3.99%",
    features: ["Up to 80% LTV", "25 year terms", "Fixed & variable rates"],
  },
  {
    id: "non-resident",
    title: "Non-Resident Mortgages",
    description: "UAE Mortgages For Overseas Buyers",
    icon: Building2,
    rate: "4.49%",
    features: ["Up to 60% LTV", "20 year terms", "Multiple currencies"],
  },
  {
    id: "equity-release",
    title: "Equity Release / Buyouts",
    description: "Refinance To Unlock Home Equity",
    icon: TrendingUp,
    rate: "4.25%",
    features: ["Cash out option", "Lower rates", "Debt consolidation"],
  },
  {
    id: "commercial",
    title: "Commercial Property",
    description: "Financing For Commercial Property Deals",
    icon: Shield,
    rate: "5.25%",
    features: ["Office & retail", "Industrial units", "Flexible terms"],
  },
];

const featuredOffers = [
  {
    id: 1,
    bank: "Emirates NBD",
    rate: "3.99%",
    type: "Fixed 3 Years",
    maxLtv: "80%",
    processingFee: "1%",
    featured: true,
  },
  {
    id: 2,
    bank: "ADCB",
    rate: "4.15%",
    type: "Variable",
    maxLtv: "75%",
    processingFee: "0.75%",
    featured: false,
  },
  {
    id: 3,
    bank: "Mashreq Bank",
    rate: "4.25%",
    type: "Fixed 5 Years",
    maxLtv: "80%",
    processingFee: "1%",
    featured: false,
  },
];

const stats = [
  { value: "50+", label: "Partner Banks" },
  { value: "AED 2B+", label: "Mortgages Arranged" },
  { value: "5,000+", label: "Happy Customers" },
  { value: "48hrs", label: "Pre-Approval" },
];

export default function Home() {
  return (
    <Layout>
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6" data-testid="badge-smart-way">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm text-muted-foreground">The Smart Way</span>
              </div>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="text-hero-title">
                to Get a{" "}
                <span className="gradient-text">Mortgage</span>
                {" "}in Dubai
              </h1>
              
              <p className="text-lg text-muted-foreground mb-8 max-w-lg" data-testid="text-hero-description">
                Personalized Mortgage Solutions Tailored To Your Financial Profile Through Our Banking Network
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/calculator">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 glow-sm" data-testid="button-calculate-mortgage">
                    Calculate Your Mortgage
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/application">
                  <Button size="lg" variant="outline" className="gap-2" data-testid="button-get-pre-approved">
                    Get Pre-Approved
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="text-center sm:text-left"
                    data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-2xl" />
                <Card className="relative glass-strong rounded-3xl overflow-hidden gradient-border">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-display font-semibold text-lg">Today's Best Rates</h3>
                      <span className="text-xs text-muted-foreground">Updated live</span>
                    </div>
                    
                    <div className="space-y-4">
                      {featuredOffers.map((offer, i) => (
                        <motion.div
                          key={offer.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + i * 0.1 }}
                          className={`p-4 rounded-xl ${offer.featured ? "bg-primary/10 border border-primary/20" : "bg-white/5"}`}
                          data-testid={`offer-card-${offer.id}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{offer.bank}</span>
                            {offer.featured && (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">Best Rate</span>
                            )}
                          </div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-bold text-primary">{offer.rate}</span>
                            <span className="text-sm text-muted-foreground">APR</span>
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>{offer.type}</span>
                            <span>Up to {offer.maxLtv} LTV</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    <Link href="/application">
                      <Button className="w-full mt-6 bg-primary hover:bg-primary/90" data-testid="button-view-all-offers">
                        View All Offers
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4" data-testid="text-services-title">
              Mortgage Solutions for Everyone
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Whether you're a UAE resident, overseas investor, or looking to refinance, we have the right solution for you.
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mortgageTypes.map((type, i) => (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href="/calculator">
                  <Card 
                    className="group h-full glass hover:bg-white/5 transition-all cursor-pointer gradient-border"
                    data-testid={`card-mortgage-type-${type.id}`}
                  >
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                        <type.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-display font-semibold text-lg mb-1">{type.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{type.description}</p>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-2xl font-bold text-primary">{type.rate}</span>
                        <span className="text-xs text-muted-foreground">from</span>
                      </div>
                      <ul className="space-y-2">
                        {type.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="w-3 h-3 text-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4" data-testid="text-how-it-works">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get your mortgage approved in 4 simple steps
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: 1, icon: Calculator, title: "Calculate", desc: "Use our calculator to estimate your mortgage" },
              { step: 2, icon: Users, title: "Apply", desc: "Fill out our simple application form" },
              { step: 3, icon: Clock, title: "Get Offers", desc: "Receive personalized offers from our partners" },
              { step: 4, icon: CheckCircle2, title: "Sign & Close", desc: "Sign digitally and close your mortgage" },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
                data-testid={`step-${item.step}`}
              >
                {i < 3 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary/50 to-primary/10" />
                )}
                <div className="relative w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 glow-sm">
                  <item.icon className="w-7 h-7 text-primary" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </div>
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/application">
              <Button size="lg" className="bg-primary hover:bg-primary/90 glow-sm" data-testid="button-start-application">
                Start Your Application
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-emerald-400 flex items-center justify-center">
                <span className="font-display font-bold text-primary-foreground text-sm">R</span>
              </div>
              <span className="font-display font-semibold text-foreground">Revona</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Revona. All rights reserved. Dubai, UAE.
            </p>
          </div>
        </div>
      </footer>
    </Layout>
  );
}

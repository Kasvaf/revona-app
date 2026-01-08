import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Shield, CreditCard, FileText, LogOut, ChevronRight, Settings, Mail, Phone, MapPin, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Layout } from "@/components/layout/Layout";
import { Badge } from "@/components/ui/badge";

const mockUser = {
  name: "Ahmed Al Rashid",
  email: "ahmed.rashid@example.com",
  phone: "+971 50 123 4567",
  location: "Dubai, UAE",
  memberSince: "January 2025",
  status: "Verified",
};

const applications = [
  {
    id: "REV-2026-001234",
    property: "Marina View Tower, Apt 1205",
    status: "In Progress",
    bank: "Emirates NBD",
    amount: "AED 1,600,000",
    date: "Jan 8, 2026",
  },
  {
    id: "REV-2025-004521",
    property: "Palm Residences, Villa 42",
    status: "Completed",
    bank: "ADCB",
    amount: "AED 3,200,000",
    date: "Sep 15, 2025",
  },
];

export default function Profile() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    push: false,
    marketing: false,
  });

  return (
    <Layout>
      <div className="min-h-screen py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="glass gradient-border overflow-hidden">
              <div className="h-24 bg-gradient-to-r from-primary/20 to-primary/5" />
              <CardContent className="relative px-6 pb-6">
                <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-emerald-400 flex items-center justify-center text-3xl font-bold text-primary-foreground glow-sm">
                    {mockUser.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h1 className="font-display text-2xl font-bold" data-testid="text-profile-name">
                        {mockUser.name}
                      </h1>
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        {mockUser.status}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">Member since {mockUser.memberSince}</p>
                  </div>
                  <Button variant="outline" className="gap-2" data-testid="button-edit-profile">
                    <Settings className="w-4 h-4" />
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="bg-muted/50">
              <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
              <TabsTrigger value="applications" data-testid="tab-applications">Applications</TabsTrigger>
              <TabsTrigger value="notifications" data-testid="tab-notifications">Notifications</TabsTrigger>
              <TabsTrigger value="security" data-testid="tab-security">Security</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid sm:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card className="glass h-full">
                    <CardHeader>
                      <CardTitle className="font-display text-lg flex items-center gap-2">
                        <User className="w-5 h-5 text-primary" />
                        Contact Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Mail className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p className="font-medium" data-testid="text-user-email">{mockUser.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Phone className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <p className="font-medium" data-testid="text-user-phone">{mockUser.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Location</p>
                          <p className="font-medium">{mockUser.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="glass h-full">
                    <CardHeader>
                      <CardTitle className="font-display text-lg flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-primary" />
                        Quick Stats
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-white/5 text-center">
                          <p className="text-3xl font-bold text-primary">2</p>
                          <p className="text-sm text-muted-foreground">Applications</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 text-center">
                          <p className="text-3xl font-bold text-primary">1</p>
                          <p className="text-sm text-muted-foreground">Active</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 text-center">
                          <p className="text-3xl font-bold text-primary">8</p>
                          <p className="text-sm text-muted-foreground">Documents</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 text-center">
                          <p className="text-3xl font-bold text-primary">3</p>
                          <p className="text-sm text-muted-foreground">Offers</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="applications">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="font-display">Your Applications</CardTitle>
                    <CardDescription>Track and manage your mortgage applications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {applications.map((app) => (
                      <Card 
                        key={app.id} 
                        className={`glass transition-colors hover:bg-white/5 ${
                          app.status === "In Progress" ? "border-primary/20" : ""
                        }`}
                        data-testid={`card-application-${app.id}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                app.status === "In Progress" ? "bg-primary/10" : "bg-muted"
                              }`}>
                                <FileText className={`w-6 h-6 ${
                                  app.status === "In Progress" ? "text-primary" : "text-muted-foreground"
                                }`} />
                              </div>
                              <div>
                                <p className="font-medium">{app.property}</p>
                                <p className="text-sm text-muted-foreground">{app.id}</p>
                              </div>
                            </div>
                            <div className="text-right hidden sm:block">
                              <Badge variant={app.status === "In Progress" ? "default" : "secondary"}>
                                {app.status}
                              </Badge>
                              <p className="text-sm text-muted-foreground mt-1">{app.bank}</p>
                            </div>
                            <Button variant="ghost" size="icon">
                              <ChevronRight className="w-5 h-5" />
                            </Button>
                          </div>
                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                            <div>
                              <p className="text-sm text-muted-foreground">Amount</p>
                              <p className="font-semibold">{app.amount}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-muted-foreground">Date</p>
                              <p className="font-medium">{app.date}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="notifications">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="font-display flex items-center gap-2">
                      <Bell className="w-5 h-5 text-primary" />
                      Notification Preferences
                    </CardTitle>
                    <CardDescription>Manage how you receive updates about your applications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="font-medium">Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive updates via email</p>
                      </div>
                      <Switch
                        checked={notifications.email}
                        onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, email: checked }))}
                        data-testid="switch-email-notifications"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="font-medium">SMS Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive updates via text message</p>
                      </div>
                      <Switch
                        checked={notifications.sms}
                        onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, sms: checked }))}
                        data-testid="switch-sms-notifications"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="font-medium">Push Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive browser push notifications</p>
                      </div>
                      <Switch
                        checked={notifications.push}
                        onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, push: checked }))}
                        data-testid="switch-push-notifications"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="font-medium">Marketing Communications</Label>
                        <p className="text-sm text-muted-foreground">Receive offers and updates</p>
                      </div>
                      <Switch
                        checked={notifications.marketing}
                        onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, marketing: checked }))}
                        data-testid="switch-marketing-notifications"
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="security">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="glass">
                  <CardHeader>
                    <CardTitle className="font-display flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary" />
                      Security Settings
                    </CardTitle>
                    <CardDescription>Manage your account security</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Card className="glass hover:bg-white/5 transition-colors cursor-pointer">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-medium">Change Password</p>
                          <p className="text-sm text-muted-foreground">Update your account password</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </CardContent>
                    </Card>
                    <Card className="glass hover:bg-white/5 transition-colors cursor-pointer">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-medium">Two-Factor Authentication</p>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                        </div>
                        <Badge variant="secondary">Disabled</Badge>
                      </CardContent>
                    </Card>
                    <Card className="glass hover:bg-white/5 transition-colors cursor-pointer">
                      <CardContent className="p-4 flex items-center justify-between">
                        <div>
                          <p className="font-medium">Login History</p>
                          <p className="text-sm text-muted-foreground">View recent account activity</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </CardContent>
                    </Card>
                    <Button variant="destructive" className="w-full gap-2 mt-4" data-testid="button-logout">
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
}

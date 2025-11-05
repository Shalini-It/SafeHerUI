import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Target, Heart, Mail, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  const team = [
    {
      name: "Nandini Yadav",
      id: "2201220130077",
      role: "Developer",
    },
    {
      name: "Shalini Singh",
      id: "2201220130100",
      role: "Developer",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "AI-Powered Protection",
      description: "Advanced analytics to predict and detect potential safety threats",
    },
    {
      icon: Target,
      title: "Real-Time Alerts",
      description: "Instant notifications about unsafe zones and emergency situations",
    },
    {
      icon: Heart,
      title: "Community Support",
      description: "Built by women, for women, with empathy and understanding",
    },
  ];

  return (
    <div className="min-h-screen pb-20 pt-4">
      <div className="container max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold text-foreground mb-1">
            About SafeHer
          </h2>
          <p className="text-muted-foreground">
            Our mission and team
          </p>
        </motion.div>

        <Card className="mb-6 bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">SafeHer</h3>
                <p className="text-sm text-muted-foreground">AI-Powered Women's Safety</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In today's world, ensuring women's safety is a growing concern, especially in urban areas. 
              SafeHer is a smart system that uses real-time data and AI analytics to predict, detect, and 
              respond to potential safety threats for women.
            </p>
          </CardContent>
        </Card>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Our Mission</h3>
          <div className="space-y-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">
                          {feature.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              Our Team
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {team.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-3 rounded-lg bg-muted/30"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-primary-foreground font-bold text-lg">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-foreground">{member.name}</p>
                  <p className="text-xs text-muted-foreground">{member.id}</p>
                  <p className="text-xs text-primary">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Key Objectives</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Analyze crime data and predict unsafe zones
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Provide real-time location tracking and emergency alerts
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Offer smart recommendations to avoid high-risk areas
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Visualize safety levels on maps for better route planning
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              Contact Us
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Have questions or suggestions? We'd love to hear from you.
            </p>
            <Button className="w-full" data-testid="button-contact">
              Send Message
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

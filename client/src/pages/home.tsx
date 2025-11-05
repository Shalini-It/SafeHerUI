import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { 
  AlertTriangle, 
  Camera, 
  Newspaper, 
  Volume2, 
  Info, 
  Share2 
} from "lucide-react";
import { Link } from "wouter";

const features = [
  {
    id: "emergency-sos",
    title: "Emergency SOS",
    description: "Quick access to emergency services",
    icon: AlertTriangle,
    path: "/emergency",
    color: "text-destructive",
    bgGradient: "from-destructive/10 to-destructive/5",
    pulse: true,
    size: "large",
  },
  {
    id: "hidden-camera",
    title: "Hidden Camera Detector",
    description: "Detect hidden surveillance devices",
    icon: Camera,
    path: "/camera-detector",
    color: "text-primary",
    bgGradient: "from-primary/10 to-primary/5",
  },
  {
    id: "womens-news",
    title: "Women's News",
    description: "Safety tips and latest updates",
    icon: Newspaper,
    path: "/news",
    color: "text-chart-3",
    bgGradient: "from-chart-3/10 to-chart-3/5",
  },
  {
    id: "siren-alarm",
    title: "Siren Alarm",
    description: "Activate loud emergency siren",
    icon: Volume2,
    path: "/siren",
    color: "text-chart-2",
    bgGradient: "from-chart-2/10 to-chart-2/5",
  },
  {
    id: "about-us",
    title: "About Us",
    description: "Learn about our mission",
    icon: Info,
    path: "/about",
    color: "text-chart-4",
    bgGradient: "from-chart-4/10 to-chart-4/5",
  },
  {
    id: "share-app",
    title: "Share App",
    description: "Share with friends and family",
    icon: Share2,
    path: "/share",
    color: "text-chart-1",
    bgGradient: "from-chart-1/10 to-chart-1/5",
  },
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen pb-20 pt-4">
      <div className="container max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold text-foreground mb-1">
            Welcome to SafeHer
          </h2>
          <p className="text-muted-foreground">
            Your personal safety companion
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-4"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isLarge = feature.size === "large";
            
            return (
              <motion.div
                key={feature.id}
                variants={cardVariants}
                className={isLarge ? "col-span-2" : "col-span-1"}
              >
                <Link href={feature.path}>
                  <Card
                    className={`relative overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-300 ${
                      isLarge ? "p-8" : "p-6"
                    } bg-gradient-to-br ${feature.bgGradient}`}
                    data-testid={`card-${feature.id}`}
                  >
                    {feature.pulse && (
                      <div className="absolute inset-0 bg-destructive/5 animate-pulse rounded-lg" />
                    )}
                    
                    <div className={`flex ${isLarge ? "items-center gap-6" : "flex-col items-center text-center gap-4"}`}>
                      <div className={`relative ${isLarge ? "flex-shrink-0" : ""}`}>
                        <div
                          className={`${
                            isLarge ? "w-16 h-16" : "w-14 h-14"
                          } rounded-full bg-background flex items-center justify-center shadow-sm`}
                        >
                          <Icon className={`${isLarge ? "w-8 h-8" : "w-7 h-7"} ${feature.color}`} />
                        </div>
                        {feature.pulse && (
                          <div className="absolute inset-0 rounded-full bg-destructive/20 animate-ping" />
                        )}
                      </div>
                      
                      <div className={isLarge ? "flex-1" : ""}>
                        <h3 className={`font-semibold text-foreground ${isLarge ? "text-xl mb-1" : "text-base mb-1"}`}>
                          {feature.title}
                        </h3>
                        <p className={`text-muted-foreground ${isLarge ? "text-sm" : "text-xs"}`}>
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

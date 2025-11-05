import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/SplashScreen";
import Toolbar from "@/components/Toolbar";
import BottomNav from "@/components/BottomNav";
import Home from "@/pages/home";
import Emergency from "@/pages/emergency";
import CameraDetector from "@/pages/camera-detector";
import News from "@/pages/news";
import Siren from "@/pages/siren";
import About from "@/pages/about";
import Share from "@/pages/share";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Toolbar />
      <main className="flex-1 overflow-y-auto">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/emergency" component={Emergency} />
          <Route path="/camera-detector" component={CameraDetector} />
          <Route path="/news" component={News} />
          <Route path="/siren" component={Siren} />
          <Route path="/about" component={About} />
          <Route path="/share" component={Share} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <BottomNav />
    </div>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem("hasSeenSplash");
    if (hasSeenSplash) {
      setShowSplash(false);
    }
  }, []);

  const handleSplashComplete = () => {
    sessionStorage.setItem("hasSeenSplash", "true");
    setShowSplash(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AnimatePresence mode="wait">
          {showSplash ? (
            <SplashScreen key="splash" onComplete={handleSplashComplete} />
          ) : (
            <Router key="main" />
          )}
        </AnimatePresence>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

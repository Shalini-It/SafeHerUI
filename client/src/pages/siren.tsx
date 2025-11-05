import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX, AlertTriangle, Info } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";

export default function Siren() {
  const [isActive, setIsActive] = useState(false);
  const [volume, setVolume] = useState([80]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const toggleSiren = () => {
    if (!isActive) {
      setIsActive(true);
      toast({
        title: "Siren Activated",
        description: "Loud alarm is now playing to attract attention",
        variant: "destructive",
      });
      
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200, 100, 200]);
      }
    } else {
      setIsActive(false);
      toast({
        title: "Siren Deactivated",
        description: "Alarm has been stopped",
      });
    }
  };

  return (
    <div className="min-h-screen pb-20 pt-4">
      <div className="container max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold text-foreground mb-1">
            Siren Alarm
          </h2>
          <p className="text-muted-foreground">
            Activate loud emergency siren
          </p>
        </motion.div>

        <Card className="mb-6 bg-gradient-to-br from-destructive/10 to-destructive/5">
          <CardContent className="p-8">
            <div className="flex flex-col items-center">
              <motion.div
                animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
                className="relative mb-8"
              >
                <div className={`w-40 h-40 rounded-full flex items-center justify-center shadow-2xl transition-colors ${
                  isActive ? "bg-destructive" : "bg-background"
                }`}>
                  {isActive ? (
                    <VolumeX className="w-20 h-20 text-destructive-foreground" />
                  ) : (
                    <Volume2 className="w-20 h-20 text-destructive" />
                  )}
                </div>
                {isActive && (
                  <>
                    <div className="absolute inset-0 rounded-full border-4 border-destructive/30 animate-ping" />
                    <div className="absolute inset-0 rounded-full bg-destructive/20 animate-pulse" />
                  </>
                )}
              </motion.div>

              <Button
                onClick={toggleSiren}
                size="lg"
                variant={isActive ? "outline" : "destructive"}
                className="w-full max-w-xs mb-6"
                data-testid="button-toggle-siren"
              >
                {isActive ? "STOP SIREN" : "ACTIVATE SIREN"}
              </Button>

              <div className="w-full max-w-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Volume</span>
                  <span className="text-sm text-muted-foreground">{volume[0]}%</span>
                </div>
                <Slider
                  value={volume}
                  onValueChange={setVolume}
                  max={100}
                  step={10}
                  className="w-full"
                  disabled={isActive}
                  data-testid="slider-volume"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-4 bg-amber-500/10 border-amber-500/20">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm text-foreground mb-1">
                  Use Responsibly
                </p>
                <p className="text-xs text-muted-foreground">
                  This alarm is very loud. Only use in genuine emergency situations to attract attention and deter threats.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Info className="w-4 h-4 text-primary" />
              When to Use
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                When you feel threatened or unsafe in a public place
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                To attract attention from nearby people who can help
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                To deter potential attackers or suspicious individuals
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                In combination with emergency SOS for maximum safety
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

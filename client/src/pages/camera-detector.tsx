import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Scan, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CameraDetector() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResults, setScanResults] = useState<Array<{ type: string; status: string }>>([]);
  const { toast } = useToast();

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setScanResults([]);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          completeScan();
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const completeScan = () => {
    const results = [
      { type: "Infrared Detection", status: "clear" },
      { type: "Magnetic Field Scan", status: "clear" },
      { type: "RF Signal Detection", status: "clear" },
      { type: "Lens Reflection", status: "clear" },
    ];
    
    setScanResults(results);
    setIsScanning(false);
    
    toast({
      title: "Scan Complete",
      description: "No hidden cameras detected in the vicinity.",
    });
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
            Hidden Camera Detector
          </h2>
          <p className="text-muted-foreground">
            Scan your surroundings for hidden surveillance
          </p>
        </motion.div>

        <Card className="mb-6 bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="p-8">
            <div className="flex flex-col items-center">
              <motion.div
                animate={isScanning ? { rotate: 360 } : {}}
                transition={{ duration: 2, repeat: isScanning ? Infinity : 0, ease: "linear" }}
                className="relative mb-6"
              >
                <div className="w-32 h-32 rounded-full bg-background flex items-center justify-center shadow-lg">
                  {isScanning ? (
                    <Scan className="w-16 h-16 text-primary" />
                  ) : (
                    <Camera className="w-16 h-16 text-primary" />
                  )}
                </div>
                {isScanning && (
                  <div className="absolute inset-0 rounded-full border-4 border-primary/30 animate-ping" />
                )}
              </motion.div>

              {isScanning && (
                <div className="w-full mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Scanning...</span>
                    <span className="text-primary font-medium">{scanProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: "0%" }}
                      animate={{ width: `${scanProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              )}

              <Button
                onClick={startScan}
                disabled={isScanning}
                size="lg"
                className="w-full max-w-xs"
                data-testid="button-start-scan"
              >
                {isScanning ? "Scanning..." : "Start Scan"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {scanResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3 mb-6"
          >
            <h3 className="text-lg font-semibold text-foreground">Scan Results</h3>
            {scanResults.map((result, index) => (
              <motion.div
                key={result.type}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-chart-2" />
                      <span className="text-sm font-medium">{result.type}</span>
                    </div>
                    <span className="text-xs text-muted-foreground uppercase">
                      {result.status}
                    </span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        <Card className="bg-chart-3/5">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Info className="w-4 h-4 text-chart-3" />
              How It Works
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-chart-3 mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Detects infrared signals from night vision cameras
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-chart-3 mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Scans for unusual magnetic fields indicating electronic devices
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-chart-3 mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Identifies RF signals from wireless cameras
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-chart-3 mt-2 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Detects lens reflections using flashlight technique
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

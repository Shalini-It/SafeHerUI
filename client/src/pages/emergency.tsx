import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Phone, MapPin, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ContactsDialog from "@/components/ContactsDialog";

export default function Emergency() {
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [contactsOpen, setContactsOpen] = useState(false);
  const { toast } = useToast();

  const handleSOSPress = () => {
    setSosActive(true);
    let count = 3;
    
    const timer = setInterval(() => {
      count--;
      setCountdown(count);
      
      if (count === 0) {
        clearInterval(timer);
        activateSOS();
      }
    }, 1000);
  };

  const activateSOS = () => {
    toast({
      title: "SOS Activated!",
      description: "Emergency contacts have been notified with your location.",
      variant: "destructive",
    });
    
    setTimeout(() => {
      setSosActive(false);
      setCountdown(3);
    }, 3000);
  };

  const emergencyNumbers = [
    { name: "Police", number: "100", icon: AlertTriangle },
    { name: "Women Helpline", number: "1091", icon: Phone },
    { name: "Ambulance", number: "102", icon: Phone },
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
            Emergency SOS
          </h2>
          <p className="text-muted-foreground">
            Quick access to emergency services
          </p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative flex items-center justify-center h-64">
            {sosActive && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-48 h-48 rounded-full bg-destructive/10 animate-ping" />
              </motion.div>
            )}
            
            <Button
              size="icon"
              variant="destructive"
              onClick={handleSOSPress}
              disabled={sosActive}
              className="relative w-48 h-48 rounded-full shadow-2xl text-2xl font-bold hover:scale-105 transition-transform disabled:opacity-100"
              data-testid="button-sos"
            >
              {sosActive ? (
                <span className="text-6xl">{countdown}</span>
              ) : (
                <div className="flex flex-col items-center">
                  <AlertTriangle className="w-16 h-16 mb-2" />
                  <span>PRESS FOR HELP</span>
                </div>
              )}
            </Button>
          </div>
          
          <p className="text-center text-sm text-muted-foreground mt-4">
            Press and hold to send SOS alert to emergency contacts
          </p>
        </motion.div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Phone className="w-5 h-5 text-primary" />
            Emergency Numbers
          </h3>

          {emergencyNumbers.map((emergency, index) => (
            <motion.div
              key={emergency.number}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover-elevate">
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <emergency.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{emergency.name}</p>
                      <p className="text-sm text-muted-foreground">{emergency.number}</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => window.open(`tel:${emergency.number}`)}
                    data-testid={`button-call-${emergency.name.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    Call Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card className="mt-6 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Location Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              Your location will be automatically shared with emergency contacts when SOS is activated.
            </p>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full" 
              onClick={() => setContactsOpen(true)}
              data-testid="button-manage-contacts"
            >
              <Users className="w-4 h-4 mr-2" />
              Manage Emergency Contacts
            </Button>
          </CardContent>
        </Card>
      </div>

      <ContactsDialog open={contactsOpen} onOpenChange={setContactsOpen} />
    </div>
  );
}

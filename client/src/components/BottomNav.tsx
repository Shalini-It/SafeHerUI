import { Home, AlertTriangle, Newspaper, User } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/emergency", icon: AlertTriangle, label: "Emergency" },
    { path: "/news", icon: Newspaper, label: "News" },
    { path: "/about", icon: User, label: "About" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-card-border shadow-lg">
      <div className="container max-w-md mx-auto">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link
                key={item.path}
                href={item.path}
                className="flex-1"
              >
                <button
                  className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "fill-current" : ""}`} />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

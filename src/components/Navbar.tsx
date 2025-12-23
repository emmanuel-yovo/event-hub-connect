import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  X, 
  Calendar, 
  Newspaper, 
  Ticket, 
  User, 
  ChevronDown,
  CreditCard,
  QrCode,
  Bell,
  BarChart3,
  Globe,
  Shield,
  Smartphone
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const features = [
  {
    icon: Ticket,
    title: "Billetterie complète",
    description: "Billets gratuits ou payants avec tarifs multiples",
  },
  {
    icon: CreditCard,
    title: "Paiements sécurisés",
    description: "Intégration Stripe et PayPal",
  },
  {
    icon: QrCode,
    title: "Check-in mobile",
    description: "Scannez les QR codes pour un accueil rapide",
  },
  {
    icon: Bell,
    title: "Notifications push",
    description: "Informez vos participants instantanément",
  },
  {
    icon: BarChart3,
    title: "Analytics avancés",
    description: "Tableaux de bord détaillés",
  },
  {
    icon: Globe,
    title: "Multi-événements",
    description: "Gérez plusieurs événements simultanément",
  },
  {
    icon: Shield,
    title: "RGPD compliant",
    description: "Protection des données",
  },
  {
    icon: Smartphone,
    title: "App mobile PWA",
    description: "App installable sur tous les smartphones",
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);

  const navLinks = [
    { name: "Événements", href: "#events", icon: Calendar },
    { name: "Actualités", href: "#news", icon: Newspaper },
    { name: "Billetterie", href: "#tickets", icon: Ticket },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/30 group-hover:shadow-primary/50 transition-shadow">
              <span className="text-primary-foreground font-display font-bold text-xl">E</span>
            </div>
            <span className="font-display font-bold text-xl text-foreground">
              Event<span className="text-gradient">ify</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 text-sm font-medium"
              >
                <link.icon className="w-4 h-4" />
                {link.name}
              </a>
            ))}
            
            {/* Features Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button 
                  type="button"
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 text-sm font-medium outline-none"
                >
                  <Ticket className="w-4 h-4" />
                  Fonctionnalités
                  <ChevronDown className="w-3 h-3" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent 
                className="w-80 p-4 bg-card border border-border shadow-elevated z-50"
                align="center"
                sideOffset={8}
              >
                <div className="grid grid-cols-1 gap-2">
                  {features.map((feature, index) => (
                    <DropdownMenuItem 
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg cursor-pointer hover:bg-secondary/50 focus:bg-secondary/50"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
                        <feature.icon className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{feature.title}</p>
                        <p className="text-xs text-muted-foreground">{feature.description}</p>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/auth">
              <Button variant="ghost" size="sm" className="gap-2">
                <User className="w-4 h-4" />
                Connexion
              </Button>
            </Link>
            <Button variant="hero" size="sm">
              Créer un événement
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  <link.icon className="w-5 h-5" />
                  {link.name}
                </a>
              ))}
              
              {/* Mobile Features Accordion */}
              <div>
                <button
                  onClick={() => setFeaturesOpen(!featuresOpen)}
                  className="flex items-center justify-between w-full text-muted-foreground hover:text-foreground transition-colors py-2"
                >
                  <div className="flex items-center gap-3">
                    <Ticket className="w-5 h-5" />
                    Fonctionnalités
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${featuresOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {featuresOpen && (
                  <div className="mt-2 ml-8 space-y-2 animate-fade-in">
                    {features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3 p-2 rounded-lg">
                        <div className="w-6 h-6 rounded-md bg-gradient-primary flex items-center justify-center shrink-0">
                          <feature.icon className="w-3 h-3 text-primary-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{feature.title}</p>
                          <p className="text-xs text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <Link to="/auth" onClick={() => setIsOpen(false)}>
                  <Button variant="ghost" className="justify-start gap-2 w-full">
                    <User className="w-4 h-4" />
                    Connexion
                  </Button>
                </Link>
                <Button variant="hero">
                  Créer un événement
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

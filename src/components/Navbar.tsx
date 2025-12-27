import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, User } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string | null>(null);
  const location = useLocation();

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "Événements", href: "#events" },
    { name: "Catégories", href: "#categories" },
    { name: "Localisation", href: "#location" },
    { name: "À propos", href: "/about" },
  ];

  const isActive = (href: string) => {
    if (href.startsWith("#")) {
      return activeHash === href;
    }
    if (href === "/") return location.pathname === "/" && !activeHash;
    return location.pathname === href;
  };

  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      setActiveHash(href);
    } else {
      setActiveHash(null);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-4">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <span className="text-primary-foreground font-display font-bold text-2xl">E</span>
            </div>
          </Link>

          {/* Desktop Navigation - Centered Pill */}
          <div className="hidden md:flex items-center">
            <div className="nav-pill rounded-full px-2 py-2 flex items-center gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                const isExternal = link.href.startsWith("#");
                
                if (isExternal) {
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                        active
                          ? "bg-accent text-accent-foreground"
                          : "text-nav-foreground/80 hover:text-nav-foreground hover:bg-white/10"
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                }
                
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      active
                        ? "bg-accent text-accent-foreground"
                        : "text-nav-foreground/80 hover:text-nav-foreground hover:bg-white/10"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Desktop Auth Button */}
          <div className="hidden md:flex items-center">
            <Link to="/auth">
              <Button variant="signup" size="default" className="gap-2">
                Inscription
                <User className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground bg-card rounded-full shadow-soft"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 bg-card rounded-2xl shadow-elevated p-4 animate-fade-in">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isExternal = link.href.startsWith("#");
                
                if (isExternal) {
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      className={`px-4 py-3 rounded-xl transition-colors font-medium ${
                        isActive(link.href)
                          ? "bg-accent text-accent-foreground"
                          : "text-foreground hover:bg-secondary"
                      }`}
                      onClick={() => {
                        handleNavClick(link.href);
                        setIsOpen(false);
                      }}
                    >
                      {link.name}
                    </a>
                  );
                }
                
                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`px-4 py-3 rounded-xl transition-colors font-medium ${
                      isActive(link.href)
                        ? "bg-accent text-accent-foreground"
                        : "text-foreground hover:bg-secondary"
                    }`}
                    onClick={() => {
                      handleNavClick(link.href);
                      setIsOpen(false);
                    }}
                  >
                    {link.name}
                  </Link>
                );
              })}
              
              <div className="pt-4 border-t border-border mt-2">
                <Link to="/auth" onClick={() => setIsOpen(false)}>
                  <Button variant="hero" className="w-full gap-2">
                    Inscription
                    <User className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

import { Calendar, MapPin, Grid3X3, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1920&q=80')"
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-6 animate-slide-up leading-tight">
            Votre Portail vers les
            <br />
            <span className="text-primary">Festivals</span> & <span className="text-accent">Événements</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Découvrez les meilleurs événements près de chez vous. Concerts, festivals, conférences et plus encore.
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl p-3 shadow-elevated max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {/* Date Filter */}
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer">
                <Calendar className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="text-sm font-medium text-foreground">Choisir une date</p>
                </div>
              </div>

              {/* Location Filter */}
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer">
                <MapPin className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Localisation</p>
                  <p className="text-sm font-medium text-foreground">Toute la France</p>
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer">
                <Grid3X3 className="w-5 h-5 text-accent" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Catégorie</p>
                  <p className="text-sm font-medium text-foreground">Toutes</p>
                </div>
              </div>

              {/* Search Button */}
              <Button variant="hero" size="lg" className="h-full gap-2">
                <Search className="w-5 h-5" />
                Rechercher
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;

import { Check, ArrowRight, Handshake, TrendingUp, Users, Globe, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const partnerTypes = [
  {
    title: "Agences événementielles",
    description: "Accédez à des outils professionnels et des tarifs préférentiels pour gérer tous les événements de vos clients.",
    benefits: [
      "Commission sur chaque vente",
      "Dashboard multi-clients",
      "Support prioritaire",
      "Formation dédiée"
    ],
    icon: Users
  },
  {
    title: "Lieux & Venues",
    description: "Intégrez Eventify à votre offre et simplifiez la gestion des réservations et de la billetterie.",
    benefits: [
      "Intégration calendrier",
      "Visibilité accrue",
      "Gestion automatisée",
      "Rapports détaillés"
    ],
    icon: Globe
  },
  {
    title: "Intégrateurs techniques",
    description: "Développez des solutions sur mesure pour vos clients avec notre API et notre programme développeur.",
    benefits: [
      "API complète",
      "Documentation technique",
      "Sandbox de test",
      "Revenue sharing"
    ],
    icon: TrendingUp
  }
];

const featuredPartners = [
  { name: "EventPro Agency", logo: "EP", type: "Agence" },
  { name: "Le Grand Palais", logo: "GP", type: "Lieu" },
  { name: "TechEvents", logo: "TE", type: "Intégrateur" },
  { name: "Wedding Planners", logo: "WP", type: "Agence" },
  { name: "Convention Center", logo: "CC", type: "Lieu" },
  { name: "Digital Events", logo: "DE", type: "Intégrateur" }
];

const stats = [
  { value: "500+", label: "Partenaires actifs" },
  { value: "30%", label: "Commission moyenne" },
  { value: "10M€", label: "Revenus générés" },
  { value: "98%", label: "Satisfaction" }
];

const testimonials = [
  {
    quote: "Grâce au programme partenaires Eventify, nous avons pu augmenter notre chiffre d'affaires de 40% en un an.",
    author: "Claire Dupont",
    role: "Directrice, EventPro Agency",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
  },
  {
    quote: "L'intégration avec notre système de réservation a été fluide. Nos clients adorent l'expérience.",
    author: "Marc Leroy",
    role: "Responsable Digital, Le Grand Palais",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  }
];

const Partners = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto max-w-4xl text-center relative">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Programme Partenaires
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Grandissons <span className="text-gradient">ensemble</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            Rejoignez notre réseau de partenaires et développez votre activité 
            avec la plateforme événementielle leader du marché.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="group">
              Devenir partenaire
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline">
              Contacter l'équipe
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 border-y border-border/50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Types */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Types de partenariat
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Un programme adapté à votre activité
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Que vous soyez agence, lieu ou intégrateur, nous avons un programme fait pour vous.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {partnerTypes.map((type, index) => (
              <div 
                key={index}
                className="p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <type.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{type.title}</h3>
                <p className="text-muted-foreground mb-6">{type.description}</p>
                <ul className="space-y-3">
                  {type.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full mt-8 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  En savoir plus
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Partners */}
      <section className="py-20 px-4 bg-card/30 border-y border-border/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-muted-foreground">
              Rejoignez plus de 500 partenaires qui développent leur activité avec Eventify.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredPartners.map((partner, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl group-hover:scale-110 transition-transform">
                  {partner.logo}
                </div>
                <div className="font-medium text-sm">{partner.name}</div>
                <div className="text-xs text-muted-foreground">{partner.type}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <Star className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ce que disent nos partenaires
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="p-8 rounded-3xl bg-card border border-border/50"
              >
                <p className="text-lg mb-6 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Form */}
      <section className="py-20 px-4 bg-card/30 border-y border-border/50">
        <div className="container mx-auto max-w-2xl text-center">
          <Handshake className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à nous rejoindre ?
          </h2>
          <p className="text-muted-foreground mb-8">
            Laissez-nous vos coordonnées et un membre de notre équipe partenaires 
            vous contactera sous 24h.
          </p>
          <div className="space-y-4 max-w-md mx-auto">
            <Input 
              placeholder="Nom de votre entreprise"
              className="h-12 bg-background"
            />
            <Input 
              type="email"
              placeholder="Email professionnel"
              className="h-12 bg-background"
            />
            <Input 
              placeholder="Téléphone"
              className="h-12 bg-background"
            />
            <Button className="w-full h-12">
              Demander un partenariat
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Partners;

import { 
  Ticket, 
  CreditCard, 
  QrCode, 
  Bell, 
  BarChart3, 
  Globe,
  Shield,
  Smartphone
} from "lucide-react";

const features = [
  {
    icon: Ticket,
    title: "Billetterie complète",
    description: "Vendez des billets gratuits ou payants avec tarifs multiples : early bird, VIP, groupe, étudiant.",
  },
  {
    icon: CreditCard,
    title: "Paiements sécurisés",
    description: "Intégration Stripe et PayPal pour des transactions sûres et rapides. Revenus versés rapidement.",
  },
  {
    icon: QrCode,
    title: "Check-in mobile",
    description: "Scannez les QR codes pour un accueil rapide. Gérez les entrées en temps réel.",
  },
  {
    icon: Bell,
    title: "Notifications push",
    description: "Informez vos participants des actualités et rappels importants instantanément.",
  },
  {
    icon: BarChart3,
    title: "Analytics avancés",
    description: "Suivez vos ventes, inscriptions et engagement avec des tableaux de bord détaillés.",
  },
  {
    icon: Globe,
    title: "Multi-événements",
    description: "Gérez plusieurs événements simultanément, dans différentes villes ou en ligne.",
  },
  {
    icon: Shield,
    title: "RGPD compliant",
    description: "Protection des données de vos participants selon les normes européennes.",
  },
  {
    icon: Smartphone,
    title: "App mobile PWA",
    description: "Une app installable sur tous les smartphones, sans passer par les stores.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="tickets" className="py-20 md:py-32 bg-secondary/30 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-accent font-medium text-sm uppercase tracking-wider mb-2 block">
            Fonctionnalités
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-4">
            Tout ce dont vous avez besoin
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Une plateforme complète pour créer, gérer et promouvoir vos événements avec succès
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

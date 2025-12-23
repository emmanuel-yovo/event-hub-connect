import { 
  Ticket, 
  CreditCard, 
  QrCode, 
  Bell, 
  BarChart3, 
  Globe,
  Shield,
  Smartphone,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const features = [
  {
    icon: Ticket,
    title: "Billetterie complète",
    description: "Vendez des billets gratuits ou payants avec tarifs multiples : early bird, VIP, groupe, étudiant.",
    details: [
      "Création de billets illimitée",
      "Tarifs personnalisables",
      "Codes promo et réductions",
      "Gestion des quotas"
    ]
  },
  {
    icon: CreditCard,
    title: "Paiements sécurisés",
    description: "Intégration Stripe et PayPal pour des transactions sûres et rapides. Revenus versés rapidement.",
    details: [
      "Paiements par carte bancaire",
      "PayPal et Apple Pay",
      "Virements automatiques",
      "Factures automatiques"
    ]
  },
  {
    icon: QrCode,
    title: "Check-in mobile",
    description: "Scannez les QR codes pour un accueil rapide. Gérez les entrées en temps réel.",
    details: [
      "Scanner QR intégré",
      "Mode hors-ligne",
      "Statistiques en direct",
      "Multi-points d'entrée"
    ]
  },
  {
    icon: Bell,
    title: "Notifications push",
    description: "Informez vos participants des actualités et rappels importants instantanément.",
    details: [
      "Notifications programmées",
      "Rappels automatiques",
      "Messages ciblés",
      "Statistiques d'ouverture"
    ]
  },
  {
    icon: BarChart3,
    title: "Analytics avancés",
    description: "Suivez vos ventes, inscriptions et engagement avec des tableaux de bord détaillés.",
    details: [
      "Dashboard en temps réel",
      "Rapports exportables",
      "Suivi des conversions",
      "Analyse du comportement"
    ]
  },
  {
    icon: Globe,
    title: "Multi-événements",
    description: "Gérez plusieurs événements simultanément, dans différentes villes ou en ligne.",
    details: [
      "Gestion centralisée",
      "Équipes multiples",
      "Événements récurrents",
      "Templates réutilisables"
    ]
  },
  {
    icon: Shield,
    title: "RGPD compliant",
    description: "Protection des données de vos participants selon les normes européennes.",
    details: [
      "Données cryptées",
      "Consentement explicite",
      "Droit à l'oubli",
      "Export des données"
    ]
  },
  {
    icon: Smartphone,
    title: "App mobile PWA",
    description: "Une app installable sur tous les smartphones, sans passer par les stores.",
    details: [
      "Installation rapide",
      "Fonctionne hors-ligne",
      "Mises à jour automatiques",
      "Notifications natives"
    ]
  },
];

const Features = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-accent font-medium text-sm uppercase tracking-wider mb-4 block">
              Fonctionnalités
            </span>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-foreground mb-6">
              Tout ce dont vous avez besoin pour réussir
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl mb-8">
              Une plateforme complète pour créer, gérer et promouvoir vos événements avec succès. 
              Découvrez toutes nos fonctionnalités.
            </p>
            <Button size="lg" className="bg-gradient-primary hover:opacity-90">
              Commencer gratuitement
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated"
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <feature.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {feature.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-2">
                      {feature.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-primary rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-30" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}} />
            <div className="relative z-10">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-primary-foreground mb-4">
                Prêt à transformer vos événements ?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
                Rejoignez des milliers d'organisateurs qui font confiance à notre plateforme.
              </p>
              <Button size="lg" variant="secondary" className="font-semibold">
                Créer mon premier événement
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;

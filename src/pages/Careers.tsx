import { MapPin, Clock, Briefcase, Heart, Zap, Users, Coffee, Plane, GraduationCap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: Heart,
    title: "Santé & Bien-être",
    description: "Mutuelle premium, abonnement sport, et séances bien-être"
  },
  {
    icon: Plane,
    title: "Télétravail flexible",
    description: "Travaillez d'où vous voulez, quand vous voulez"
  },
  {
    icon: Coffee,
    title: "Bureaux inspirants",
    description: "Espaces modernes avec snacks et boissons à volonté"
  },
  {
    icon: GraduationCap,
    title: "Formation continue",
    description: "Budget formation personnel et accès à des conférences"
  },
  {
    icon: Users,
    title: "Team building",
    description: "Événements d'équipe réguliers et séminaires annuels"
  },
  {
    icon: Zap,
    title: "Équipement premium",
    description: "MacBook Pro, écran 4K et tout l'équipement nécessaire"
  }
];

const jobs = [
  {
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "Paris / Remote",
    type: "CDI",
    description: "Rejoignez notre équipe frontend pour construire des interfaces utilisateur exceptionnelles avec React et TypeScript."
  },
  {
    title: "Product Designer",
    department: "Design",
    location: "Paris",
    type: "CDI",
    description: "Concevez des expériences utilisateur intuitives et élégantes pour notre plateforme événementielle."
  },
  {
    title: "Backend Engineer",
    department: "Engineering",
    location: "Remote",
    type: "CDI",
    description: "Développez des APIs robustes et scalables avec Node.js et PostgreSQL."
  },
  {
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Paris / Lyon",
    type: "CDI",
    description: "Accompagnez nos clients dans leur réussite et assurez leur satisfaction au quotidien."
  },
  {
    title: "Growth Marketing Manager",
    department: "Marketing",
    location: "Paris",
    type: "CDI",
    description: "Pilotez nos stratégies d'acquisition et de croissance sur tous les canaux."
  },
  {
    title: "Data Analyst",
    department: "Data",
    location: "Remote",
    type: "CDI",
    description: "Analysez nos données pour guider les décisions produit et business."
  }
];

const values = [
  {
    title: "🚀 Impact réel",
    description: "Chaque membre de l'équipe contribue directement au succès de milliers d'événements."
  },
  {
    title: "🤝 Collaboration",
    description: "Nous travaillons ensemble, partageons nos idées et célébrons nos victoires."
  },
  {
    title: "📈 Croissance",
    description: "Nous investissons dans votre développement personnel et professionnel."
  },
  {
    title: "🎯 Excellence",
    description: "Nous visons toujours plus haut tout en restant pragmatiques."
  }
];

const Careers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto max-w-4xl text-center relative">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Rejoignez l'aventure
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Construisez le futur de <span className="text-gradient">l'événementiel</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            Rejoignez une équipe passionnée qui révolutionne la façon dont le monde 
            organise et vit les événements. Ensemble, créons des moments inoubliables.
          </p>
          <Button size="lg" className="group">
            Voir les offres
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      {/* Culture Values */}
      <section className="py-20 px-4 bg-card/30 border-y border-border/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Notre culture
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ce qui nous rend uniques et ce que nous valorisons au quotidien.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all"
              >
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Avantages
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pourquoi nous rejoindre ?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Nous prenons soin de notre équipe avec des avantages qui font vraiment la différence.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-card border border-border/50 hover:shadow-glow transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 px-4 bg-card/30 border-y border-border/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Offres d'emploi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Postes ouverts
            </h2>
            <p className="text-muted-foreground">
              Trouvez votre prochaine opportunité parmi nos offres actuelles.
            </p>
          </div>
          <div className="space-y-4">
            {jobs.map((job, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all cursor-pointer group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {job.title}
                      </h3>
                      <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {job.department}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">
                      {job.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" className="shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    Postuler
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Vous ne trouvez pas le poste idéal ?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Envoyez-nous une candidature spontanée ! Nous sommes toujours à la recherche 
            de talents exceptionnels pour rejoindre notre équipe.
          </p>
          <Button size="lg" variant="outline">
            Candidature spontanée
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;

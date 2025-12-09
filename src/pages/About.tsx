import { Users, Target, Heart, Award, Zap, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const values = [
  {
    icon: Heart,
    title: "Passion",
    description: "Nous croyons que chaque événement mérite d'être exceptionnel et mémorable."
  },
  {
    icon: Users,
    title: "Communauté",
    description: "Nous connectons les gens autour d'expériences partagées et de moments uniques."
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Nous repoussons les limites pour offrir les meilleures solutions technologiques."
  },
  {
    icon: Globe,
    title: "Accessibilité",
    description: "Notre plateforme est conçue pour être utilisée par tous, partout."
  }
];

const team = [
  {
    name: "Sophie Martin",
    role: "CEO & Co-fondatrice",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face"
  },
  {
    name: "Thomas Dubois",
    role: "CTO & Co-fondateur",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
  },
  {
    name: "Marie Laurent",
    role: "Directrice Marketing",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face"
  },
  {
    name: "Alexandre Petit",
    role: "Lead Développeur",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
  }
];

const stats = [
  { value: "50K+", label: "Événements créés" },
  { value: "2M+", label: "Participants" },
  { value: "150+", label: "Pays" },
  { value: "99.9%", label: "Disponibilité" }
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Notre histoire
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Créer des <span className="text-gradient">connexions</span> à travers les événements
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Fondée en 2020, Eventify est née d'une vision simple : rendre l'organisation 
            d'événements accessible à tous. Aujourd'hui, nous accompagnons des millions 
            de personnes dans la création de moments inoubliables.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 border-y border-border/50">
        <div className="container mx-auto">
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

      {/* Mission */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-6 h-6 text-primary" />
                <span className="text-primary font-medium">Notre mission</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Démocratiser l'événementiel pour tous
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Nous croyons que chacun devrait pouvoir organiser des événements 
                professionnels sans être un expert. Notre plateforme combine simplicité 
                d'utilisation et fonctionnalités puissantes pour vous permettre de vous 
                concentrer sur l'essentiel : créer des expériences mémorables.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                De la conférence internationale au mariage intimiste, du concert local 
                au webinaire d'entreprise, Eventify s'adapte à tous vos besoins.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=600&fit=crop"
                  alt="Équipe en réunion"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gradient-primary rounded-2xl -z-10 blur-2xl opacity-30" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Nos valeurs
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ce qui nous guide au quotidien
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Notre équipe
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Les visages derrière Eventify
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Une équipe passionnée qui travaille chaque jour pour vous offrir 
              la meilleure expérience événementielle.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-4 inline-block">
                  <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-border group-hover:border-primary/50 transition-colors">
                    <img 
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-4xl text-center">
          <Award className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Reconnus par l'industrie
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Eventify a été récompensée pour son innovation et son impact 
            dans le secteur de l'événementiel.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="px-6 py-3 rounded-full bg-background border border-border">
              🏆 Best Event Tech 2024
            </div>
            <div className="px-6 py-3 rounded-full bg-background border border-border">
              🚀 Startup de l'année 2023
            </div>
            <div className="px-6 py-3 rounded-full bg-background border border-border">
              ⭐ Top 50 SaaS Europe
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

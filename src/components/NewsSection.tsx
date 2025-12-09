import NewsCard from "./NewsCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Rss } from "lucide-react";

const news = [
  {
    title: "Les tendances événementielles à suivre en 2025",
    excerpt: "Découvrez les innovations qui transformeront l'industrie de l'événementiel cette année : IA, expériences immersives et durabilité.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
    category: "Tendances",
    date: "10 Déc 2024",
    readTime: "5 min",
  },
  {
    title: "Comment réussir l'organisation de votre premier événement",
    excerpt: "Guide complet pour les organisateurs débutants : de la planification à l'exécution, tous nos conseils d'experts.",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80",
    category: "Guide",
    date: "8 Déc 2024",
    readTime: "8 min",
  },
  {
    title: "La billetterie en ligne : maximiser vos ventes",
    excerpt: "Stratégies éprouvées pour augmenter vos conversions et remplir vos événements grâce à une billetterie optimisée.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&q=80",
    category: "Business",
    date: "5 Déc 2024",
    readTime: "6 min",
  },
];

const NewsSection = () => {
  return (
    <section id="news" className="py-20 md:py-32 bg-secondary/30 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-wider mb-2 block">
              Restez informé
            </span>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground">
              Actualités & Conseils
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <Button variant="outline" size="sm" className="gap-2">
              <Rss className="w-4 h-4" />
              S'abonner
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 group">
              Tous les articles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((article, index) => (
            <NewsCard key={index} {...article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;

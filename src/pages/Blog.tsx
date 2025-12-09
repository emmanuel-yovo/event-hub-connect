import { useState } from "react";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = [
  "Tous",
  "Conseils",
  "Tendances",
  "Témoignages",
  "Actualités",
  "Guides"
];

const featuredPost = {
  title: "Comment organiser un événement hybride réussi en 2024",
  excerpt: "Découvrez les meilleures pratiques pour combiner présentiel et virtuel et offrir une expérience exceptionnelle à tous vos participants.",
  image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=600&fit=crop",
  category: "Guides",
  author: "Sophie Martin",
  authorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  date: "15 Nov 2024",
  readTime: "8 min"
};

const posts = [
  {
    title: "10 tendances événementielles à suivre en 2025",
    excerpt: "De l'IA à la durabilité, découvrez ce qui façonnera l'industrie événementielle l'année prochaine.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop",
    category: "Tendances",
    author: "Thomas Dubois",
    date: "12 Nov 2024",
    readTime: "5 min"
  },
  {
    title: "Témoignage : Comment TechCorp a doublé sa participation",
    excerpt: "Une étude de cas inspirante sur l'utilisation d'Eventify pour des conférences tech à grande échelle.",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=400&fit=crop",
    category: "Témoignages",
    author: "Marie Laurent",
    date: "10 Nov 2024",
    readTime: "6 min"
  },
  {
    title: "Guide complet de la billetterie en ligne",
    excerpt: "Tout ce que vous devez savoir pour optimiser vos ventes de billets et maximiser vos revenus.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    category: "Guides",
    author: "Alexandre Petit",
    date: "8 Nov 2024",
    readTime: "10 min"
  },
  {
    title: "5 erreurs à éviter lors de l'organisation d'un mariage",
    excerpt: "Les pièges classiques et comment les contourner pour un jour J parfait.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
    category: "Conseils",
    author: "Sophie Martin",
    date: "5 Nov 2024",
    readTime: "4 min"
  },
  {
    title: "L'importance du networking dans les événements professionnels",
    excerpt: "Comment faciliter les connexions entre participants et créer de la valeur durable.",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&h=400&fit=crop",
    category: "Conseils",
    author: "Thomas Dubois",
    date: "2 Nov 2024",
    readTime: "7 min"
  },
  {
    title: "Eventify lève 10M€ pour accélérer son développement",
    excerpt: "Une nouvelle étape dans notre mission de démocratiser l'événementiel.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop",
    category: "Actualités",
    author: "Marie Laurent",
    date: "28 Oct 2024",
    readTime: "3 min"
  }
];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === "Tous" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Blog & Actualités
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Insights & <span className="text-gradient">Inspirations</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Conseils d'experts, tendances du secteur et histoires inspirantes 
              pour réussir tous vos événements.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Rechercher un article..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-card border-border/50"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border/50 text-muted-foreground hover:border-primary/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="relative rounded-3xl overflow-hidden group cursor-pointer">
            <div className="aspect-[2/1] md:aspect-[3/1]">
              <img 
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
                {featuredPost.category}
              </span>
              <h2 className="text-2xl md:text-4xl font-bold mb-4 max-w-3xl">
                {featuredPost.title}
              </h2>
              <p className="text-muted-foreground text-lg mb-6 max-w-2xl hidden md:block">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={featuredPost.authorImage}
                  alt={featuredPost.author}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="font-medium">{featuredPost.author}</div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <article 
                key={index}
                className="group cursor-pointer"
              >
                <div className="rounded-2xl overflow-hidden mb-4">
                  <div className="aspect-[3/2]">
                    <img 
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                  {post.category}
                </span>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{post.author}</span>
                  <div className="flex items-center gap-3">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                Aucun article trouvé pour cette recherche.
              </p>
            </div>
          )}

          {filteredPosts.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="group">
                Charger plus d'articles
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 bg-card/30 border-y border-border/50">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">
            Restez informé
          </h2>
          <p className="text-muted-foreground mb-8">
            Recevez nos meilleurs articles et conseils directement dans votre boîte mail.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input 
              type="email"
              placeholder="Votre email"
              className="h-12 bg-background"
            />
            <Button className="h-12 px-8">
              S'abonner
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;

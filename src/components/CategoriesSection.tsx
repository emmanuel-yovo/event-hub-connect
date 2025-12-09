import { 
  Mic2, 
  Users, 
  GraduationCap, 
  Music, 
  Briefcase, 
  HeartHandshake,
  Palette,
  Dumbbell
} from "lucide-react";

const categories = [
  { name: "Conférences", icon: Mic2, count: 245, color: "from-orange-500 to-red-500" },
  { name: "Networking", icon: Users, count: 180, color: "from-pink-500 to-rose-500" },
  { name: "Formations", icon: GraduationCap, count: 156, color: "from-violet-500 to-purple-500" },
  { name: "Concerts", icon: Music, count: 312, color: "from-blue-500 to-cyan-500" },
  { name: "Professionnels", icon: Briefcase, count: 428, color: "from-emerald-500 to-teal-500" },
  { name: "Caritatifs", icon: HeartHandshake, count: 89, color: "from-amber-500 to-orange-500" },
  { name: "Art & Culture", icon: Palette, count: 167, color: "from-fuchsia-500 to-pink-500" },
  { name: "Sport", icon: Dumbbell, count: 234, color: "from-lime-500 to-green-500" },
];

const CategoriesSection = () => {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider mb-2 block">
            Explorez
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-4">
            Catégories d'événements
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trouvez facilement les événements qui vous correspondent parmi nos nombreuses catégories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <a
              key={index}
              href="#"
              className="group relative p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="font-display font-semibold text-lg text-foreground mb-1 group-hover:text-gradient transition-all">
                  {category.name}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {category.count} événements
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;

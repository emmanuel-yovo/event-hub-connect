import EventCard from "./EventCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Filter } from "lucide-react";

const events = [
  {
    title: "Tech Summit Paris 2025",
    date: "15 Janvier 2025 • 09:00",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    category: "Conférence",
    attendees: 1250,
    price: "149€",
    isFeatured: true,
  },
  {
    title: "Soirée Networking Entrepreneurs",
    date: "20 Janvier 2025 • 19:00",
    location: "Lyon, France",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
    category: "Networking",
    attendees: 180,
    price: "Gratuit",
  },
  {
    title: "Festival de Musique Électro",
    date: "25 Janvier 2025 • 20:00",
    location: "Marseille, France",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
    category: "Concert",
    attendees: 3500,
    price: "45€",
  },
  {
    title: "Salon du Mariage",
    date: "1 Février 2025 • 10:00",
    location: "Bordeaux, France",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    category: "Salon",
    attendees: 850,
    price: "12€",
  },
  {
    title: "Webinaire Marketing Digital",
    date: "5 Février 2025 • 14:00",
    location: "En ligne",
    image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80",
    category: "Webinaire",
    attendees: 420,
    price: "Gratuit",
  },
];

const EventsSection = () => {
  return (
    <section id="events" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider mb-2 block">
              À ne pas manquer
            </span>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground">
              Événements à la une
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              Filtrer
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 group">
              Voir tout
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-12">
          <Button variant="outline" size="lg" className="gap-2">
            Charger plus d'événements
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;

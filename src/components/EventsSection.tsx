import EventCard from "./EventCard";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "Tech Summit Paris 2025",
    date: "15 Jan 2025",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
  },
  {
    title: "Festival Électro",
    date: "25 Jan 2025",
    location: "Marseille, France",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80",
  },
  {
    title: "Soirée Networking",
    date: "20 Jan 2025",
    location: "Lyon, France",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
  },
  {
    title: "Salon du Mariage",
    date: "1 Fév 2025",
    location: "Bordeaux, France",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
  },
  {
    title: "Conférence Marketing",
    date: "5 Fév 2025",
    location: "Toulouse, France",
    image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80",
  },
  {
    title: "Festival de Jazz",
    date: "10 Fév 2025",
    location: "Nice, France",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80",
  },
];

const EventsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="events" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
              Prochains événements en{" "}
              <span className="text-gradient">France</span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              className="hidden md:flex"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              className="hidden md:flex"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
            <a
              href="#"
              className="flex items-center gap-1 text-primary font-medium hover:gap-2 transition-all"
            >
              Voir plus
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Events Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;

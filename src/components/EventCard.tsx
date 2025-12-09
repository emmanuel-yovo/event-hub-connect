import { Calendar, MapPin, Users, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EventCardProps {
  title: string;
  date: string;
  location: string;
  image: string;
  category: string;
  attendees: number;
  price: string;
  isFeatured?: boolean;
}

const EventCard = ({
  title,
  date,
  location,
  image,
  category,
  attendees,
  price,
  isFeatured = false,
}: EventCardProps) => {
  return (
    <div
      className={`group relative rounded-2xl overflow-hidden bg-gradient-card border border-border hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated ${
        isFeatured ? "md:col-span-2 md:row-span-2" : ""
      }`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${isFeatured ? "h-64 md:h-80" : "h-48"}`}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="glass text-xs font-medium text-foreground px-3 py-1.5 rounded-full">
            {category}
          </span>
        </div>

        {/* Price Badge */}
        <div className="absolute top-4 right-4">
          <span className="bg-gradient-primary text-primary-foreground text-sm font-semibold px-3 py-1.5 rounded-full">
            {price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className={`font-display font-semibold text-foreground mb-3 group-hover:text-gradient transition-all ${
          isFeatured ? "text-xl md:text-2xl" : "text-lg"
        }`}>
          {title}
        </h3>

        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 text-accent" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Users className="w-4 h-4 text-primary" />
            <span>{attendees} participants</span>
          </div>
        </div>

        <Button variant="hero" className="w-full group/btn">
          <Ticket className="w-4 h-4" />
          Réserver
        </Button>
      </div>
    </div>
  );
};

export default EventCard;

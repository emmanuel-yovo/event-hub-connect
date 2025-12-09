import { Clock, ArrowUpRight } from "lucide-react";

interface NewsCardProps {
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

const NewsCard = ({ title, excerpt, image, category, date, readTime }: NewsCardProps) => {
  return (
    <article className="group relative rounded-2xl overflow-hidden bg-gradient-card border border-border hover:border-primary/30 transition-all duration-500">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
        
        {/* Category */}
        <div className="absolute top-4 left-4">
          <span className="bg-gradient-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-3 text-muted-foreground text-xs mb-3">
          <span>{date}</span>
          <span className="w-1 h-1 bg-muted-foreground rounded-full" />
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{readTime}</span>
          </div>
        </div>

        <h3 className="font-display font-semibold text-lg text-foreground mb-2 group-hover:text-gradient transition-all line-clamp-2">
          {title}
        </h3>

        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
          {excerpt}
        </p>

        <a
          href="#"
          className="inline-flex items-center gap-1 text-primary text-sm font-medium group/link"
        >
          Lire l'article
          <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </article>
  );
};

export default NewsCard;

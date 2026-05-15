import { Link } from "react-router-dom";
import { Clock } from "lucide-react";

interface ClassCardProps {
  id: string;
  title: string;
  slug: string;
  category: string;
  duration: number;
  level: string;
  thumbnail: string;
}

export default function ClassCard({
  title,
  slug,
  category,
  duration,
  level,
  thumbnail,
}: ClassCardProps) {
  return (
    <Link
      to={`/app/clase/${slug}`}
      className="group block rounded-2xl overflow-hidden bg-card border border-border hover:border-brand-coral/20 hover:shadow-xl hover:shadow-brand-coral/5 hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-2">
          <span>{category}</span>
          <span className="text-border">|</span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-3 h-3" />
            {duration} min
          </span>
        </div>
        <h3 className="font-bold text-foreground text-sm md:text-base leading-tight line-clamp-2 group-hover:text-brand-coral transition-colors">
          {title}
        </h3>
        <span className="inline-block mt-2 px-2.5 py-1 text-[10px] uppercase font-semibold tracking-wide rounded-full border border-border text-muted-foreground group-hover:border-brand-coral/30 group-hover:text-brand-coral transition-colors duration-300">
          {level}
        </span>
      </div>
    </Link>
  );
}
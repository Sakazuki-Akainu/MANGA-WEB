import { Link } from "react-router-dom";

interface MangaCardProps {
  id: string;
  title: string;
  coverUrl: string;
}

const MangaCard = ({ id, title, coverUrl }: MangaCardProps) => {
  return (
    <Link to={`/read/${id}`} className="group block">
      <div className="manga-card">
        <div className="aspect-[2/3] overflow-hidden rounded-t-lg">
          <img
            src={coverUrl}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="bg-card p-3 rounded-b-lg">
          <h3 className="font-display text-lg leading-tight tracking-wide line-clamp-2">
            {title}
          </h3>
          <div className="mt-3">
            <span className="btn-manga text-sm py-1.5 px-4 w-full">Read Now</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MangaCard;

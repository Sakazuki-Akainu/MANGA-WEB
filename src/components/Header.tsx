import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sakura transition-colors group-hover:bg-sakura-dark">
            <BookOpen className="h-5 w-5" />
          </div>
          <h1 className="font-display text-2xl tracking-wide md:text-3xl">
            Manga Reader
          </h1>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;

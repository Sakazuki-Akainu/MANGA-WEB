import { Loader2, BookOpen } from "lucide-react";
import Header from "@/components/Header";
import MangaCard from "@/components/MangaCard";
import { useComics } from "@/hooks/useComics";

const Index = () => {
  const { data: comics, isLoading, error } = useComics();

  return (
    <div className="page-container">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12 text-center animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl tracking-wide mb-4">
            Your Manga Library
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Dive into your collection with our seamless vertical scroll reader.
            No ads, no interruptions—just pure manga.
          </p>
        </section>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-sakura" />
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-20">
            <p className="text-accent font-display text-xl">
              Failed to load comics. Please try again.
            </p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && comics?.length === 0 && (
          <div className="text-center py-20 animate-fade-in">
            <div className="manga-card inline-block p-8 max-w-md">
              <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-display text-2xl mb-2">No Manga Yet</h3>
              <p className="text-muted-foreground">
                Your library is empty. Add some comics to your database to get started!
              </p>
            </div>
          </div>
        )}

        {/* Comics Grid */}
        {!isLoading && !error && comics && comics.length > 0 && (
          <section className="animate-slide-up">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
              {comics.map((comic) => (
                <MangaCard
                  key={comic.id}
                  id={comic.id}
                  title={comic.title}
                  coverUrl={comic.cover_url}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto py-6 text-center">
        <p className="text-sm text-muted-foreground">
          Built with 💗 for manga lovers
        </p>
      </footer>
    </div>
  );
};

export default Index;

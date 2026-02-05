import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { useComic } from "@/hooks/useComics";
import { extractCBZ, cleanupPages, ExtractedPage } from "@/lib/cbz-loader";

const Reader = () => {
  const { id } = useParams<{ id: string }>();
  const { data: comic, isLoading: comicLoading, error: comicError } = useComic(id || "");
  
  const [pages, setPages] = useState<ExtractedPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const loadComic = useCallback(async (url: string) => {
    setLoading(true);
    setError(null);
    setProgress(10);

    try {
      setProgress(30);
      const extractedPages = await extractCBZ(url);
      setProgress(90);
      setPages(extractedPages);
      setProgress(100);
    } catch (err) {
      console.error("Failed to load comic:", err);
      setError(
        err instanceof Error 
          ? err.message 
          : "Failed to load the comic. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (comic?.file_download_url) {
      loadComic(comic.file_download_url);
    }

  return () => {
      if (pages.length > 0) cleanupPages(pages);
    };
  }, [comic?.file_download_url]);

  if (comicLoading) {
    return (
      <div className="page-container flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-sakura" />
          <p className="mt-4 font-display text-xl">Loading manga...</p>
        </div>
      </div>
    );
  }

  if (comicError || !comic) {
    return (
      <div className="page-container flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md px-4">
          <AlertCircle className="h-16 w-16 mx-auto text-accent mb-4" />
          <h2 className="font-display text-2xl mb-2">Comic Not Found</h2>
          <p className="text-muted-foreground mb-6">
            The manga you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/" className="btn-manga">
            Back to Library
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Reader Header */}
      <div className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <Link 
            to="/" 
            className="flex items-center gap-2 font-display text-lg hover:text-sakura-dark transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          <h1 className="font-display text-xl truncate flex-1">{comic.title}</h1>
          {pages.length > 0 && (
            <span className="text-sm text-muted-foreground font-body">
              {pages.length} pages
            </span>
          )}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-32">
          <Loader2 className="h-12 w-12 animate-spin text-sakura" />
          <p className="mt-4 font-display text-xl">Extracting pages...</p>
          <div className="w-64 h-2 bg-secondary rounded mt-4 overflow-hidden">
            <div 
              className="h-full bg-sakura transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex flex-col items-center justify-center py-32 px-4">
          <AlertCircle className="h-16 w-16 text-accent mb-4" />
          <h2 className="font-display text-2xl mb-2 text-center">Failed to Load</h2>
          <p className="text-muted-foreground mb-6 text-center max-w-md">{error}</p>
          <button 
            onClick={() => comic.file_download_url && loadComic(comic.file_download_url)}
            className="btn-manga"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Reader Content - Vertical Scroll */}
      {!loading && !error && pages.length > 0 && (
        <div className="py-4 animate-fade-in">
          <div className="reader-page space-y-1">
            {pages.map((page, index) => (
              <div key={page.name} className="relative">
                <img
                  src={page.url}
                  alt={`Page ${index + 1}`}
                  className="w-full h-auto"
                  loading={index < 3 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
          
          {/* End of Chapter */}
          <div className="text-center py-16 border-t border-border mt-8">
            <p className="font-display text-2xl mb-4">End of Chapter</p>
            <Link to="/" className="btn-manga">
              Back to Library
            </Link>
          </div>
        </div>
      )}

      {/* Demo Notice */}
      {!loading && !error && pages.length === 0 && comic && (
        <div className="flex flex-col items-center justify-center py-32 px-4">
          <div className="manga-card p-8 max-w-md text-center">
            <h2 className="font-display text-2xl mb-4">Demo Mode</h2>
            <p className="text-muted-foreground mb-4">
              This is a demo entry. To test the reader, update the{" "}
              <code className="bg-secondary px-1 rounded">file_download_url</code>{" "}
              in your database with a real .cbz file URL.
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              The reader will extract images from the CBZ file and display them in a vertical scroll format.
            </p>
            <Link to="/" className="btn-manga">
              Back to Library
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reader;

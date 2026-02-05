-- Create comics table for manga reader
CREATE TABLE public.comics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  cover_url TEXT NOT NULL,
  file_download_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.comics ENABLE ROW LEVEL SECURITY;

-- Allow public read access (anyone can browse comics)
CREATE POLICY "Comics are viewable by everyone" 
ON public.comics 
FOR SELECT 
USING (true);

-- Insert sample comics for demo
INSERT INTO public.comics (title, cover_url, file_download_url) VALUES
  ('One Punch Man', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop', 'https://example.com/opm.cbz'),
  ('Attack on Titan', 'https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=400&h=600&fit=crop', 'https://example.com/aot.cbz'),
  ('My Hero Academia', 'https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?w=400&h=600&fit=crop', 'https://example.com/mha.cbz'),
  ('Demon Slayer', 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&h=600&fit=crop', 'https://example.com/ds.cbz'),
  ('Jujutsu Kaisen', 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=400&h=600&fit=crop', 'https://example.com/jjk.cbz'),
  ('Chainsaw Man', 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&h=600&fit=crop', 'https://example.com/csm.cbz');
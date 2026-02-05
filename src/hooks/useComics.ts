import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Comic {
  id: string;
  title: string;
  cover_url: string;
  file_download_url: string;
  created_at: string;
}

export const useComics = () => {
  return useQuery({
    queryKey: ["comics"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("comics")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data as Comic[];
    },
  });
};

export const useComic = (id: string) => {
  return useQuery({
    queryKey: ["comic", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("comics")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;
      return data as Comic;
    },
    enabled: !!id,
  });
};

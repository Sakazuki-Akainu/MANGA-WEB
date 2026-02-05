import JSZip from "jszip";

export interface ExtractedPage {
  name: string;
  url: string;
}

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"];

function isImageFile(filename: string): boolean {
  const lower = filename.toLowerCase();
  return IMAGE_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

function naturalSort(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

export async function extractCBZ(url: string): Promise<ExtractedPage[]> {
  // Fetch the CBZ file
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch CBZ: ${response.status} ${response.statusText}`);
  }

  const arrayBuffer = await response.arrayBuffer();

  // Load the ZIP
  const zip = await JSZip.loadAsync(arrayBuffer);

  // Extract image files
  const pages: ExtractedPage[] = [];
  const imageFiles: string[] = [];

  zip.forEach((relativePath, file) => {
    if (!file.dir && isImageFile(relativePath)) {
      imageFiles.push(relativePath);
    }
  });

  // Sort files naturally (page1, page2, page10, etc.)
  imageFiles.sort(naturalSort);

  // Create object URLs for each image
  for (const filename of imageFiles) {
    const file = zip.file(filename);
    if (file) {
      const blob = await file.async("blob");
      const objectUrl = URL.createObjectURL(blob);
      pages.push({
        name: filename,
        url: objectUrl,
      });
    }
  }

  return pages;
}

export function cleanupPages(pages: ExtractedPage[]): void {
  pages.forEach((page) => {
    URL.revokeObjectURL(page.url);
  });
}

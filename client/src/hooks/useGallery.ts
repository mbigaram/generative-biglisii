import { useState, useEffect, useCallback } from "react";

export interface ArtWork {
  id: string;
  title: string;
  thumbnail: string;
  fullImage: string;
  style: string;
  complexity: number;
  speed: number;
  timestamp: number;
  config: {
    style: string;
    complexity: number;
    speed: number;
  };
}

const STORAGE_KEY = "generative-biglis-gallery";
const MAX_ARTWORKS = 50;

export const useGallery = () => {
  const [artworks, setArtworks] = useState<ArtWork[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar galeria do localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setArtworks(Array.isArray(parsed) ? parsed : []);
      }
    } catch (error) {
      console.error("Erro ao carregar galeria:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Salvar obra na galeria
  const saveArtwork = useCallback(
    (
      canvas: HTMLCanvasElement,
      style: string,
      complexity: number,
      speed: number,
      title?: string
    ) => {
      try {
        const fullImage = canvas.toDataURL("image/png");

        // Criar thumbnail
        const thumbCanvas = document.createElement("canvas");
        thumbCanvas.width = 200;
        thumbCanvas.height = 150;
        const thumbCtx = thumbCanvas.getContext("2d");
        if (thumbCtx) {
          thumbCtx.drawImage(canvas, 0, 0, thumbCanvas.width, thumbCanvas.height);
        }
        const thumbnail = thumbCanvas.toDataURL("image/png");

        const newArtwork: ArtWork = {
          id: `art-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          title: title || `${style} - ${new Date().toLocaleString()}`,
          thumbnail,
          fullImage,
          style,
          complexity,
          speed,
          timestamp: Date.now(),
          config: { style, complexity, speed },
        };

        const updated = [newArtwork, ...artworks];

        // Limitar a 50 obras
        if (updated.length > MAX_ARTWORKS) {
          updated.pop();
        }

        setArtworks(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

        return newArtwork;
      } catch (error) {
        console.error("Erro ao salvar obra:", error);
        return null;
      }
    },
    [artworks]
  );

  // Deletar obra
  const deleteArtwork = useCallback(
    (id: string) => {
      try {
        const updated = artworks.filter((art) => art.id !== id);
        setArtworks(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (error) {
        console.error("Erro ao deletar obra:", error);
      }
    },
    [artworks]
  );

  // Limpar galeria
  const clearGallery = useCallback(() => {
    try {
      setArtworks([]);
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Erro ao limpar galeria:", error);
    }
  }, []);

  // Exportar obra como JSON
  const exportAsJSON = useCallback((artwork: ArtWork) => {
    try {
      const dataStr = JSON.stringify(artwork, null, 2);
      const dataBlob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${artwork.id}.json`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Erro ao exportar JSON:", error);
    }
  }, []);

  return {
    artworks,
    isLoading,
    saveArtwork,
    deleteArtwork,
    clearGallery,
    exportAsJSON,
  };
};

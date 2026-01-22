import { useState, useCallback } from "react";

export interface ImageData {
  src: string;
  width: number;
  height: number;
  pixels: Uint8ClampedArray;
  luminance: number[];
  colors: { r: number; g: number; b: number }[];
  dominantColors: { r: number; g: number; b: number }[];
  edges: number[];
}

export const useImageProcessor = () => {
  const [imageData, setImageData] = useState<ImageData | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Processar imagem carregada
  const processImage = useCallback((file: File): Promise<ImageData | null> => {
    return new Promise((resolve) => {
      setIsProcessing(true);

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          try {
            // Criar canvas para processar imagem
            const canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext("2d");

            if (!ctx) {
              setIsProcessing(false);
              resolve(null);
              return;
            }

            ctx.drawImage(img, 0, 0);
            const imageDataObj = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageDataObj.data;

            // Extrair luminância
            const luminance: number[] = [];
            const colors: { r: number; g: number; b: number }[] = [];

            for (let i = 0; i < data.length; i += 4) {
              const r = data[i];
              const g = data[i + 1];
              const b = data[i + 2];

              // Luminância (fórmula padrão)
              const lum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
              luminance.push(lum);
              colors.push({ r, g, b });
            }

            // Encontrar cores dominantes (usando clustering simples)
            const dominantColors = findDominantColors(colors, 5);

            // Detectar bordas (Sobel)
            const edges = detectEdges(data, canvas.width, canvas.height);

            const processed: ImageData = {
              src: canvas.toDataURL("image/png"),
              width: canvas.width,
              height: canvas.height,
              pixels: data,
              luminance,
              colors,
              dominantColors,
              edges,
            };

            setImageData(processed);
            setIsProcessing(false);
            resolve(processed);
          } catch (error) {
            console.error("Erro ao processar imagem:", error);
            setIsProcessing(false);
            resolve(null);
          }
        };

        img.onerror = () => {
          setIsProcessing(false);
          resolve(null);
        };

        img.src = e.target?.result as string;
      };

      reader.onerror = () => {
        setIsProcessing(false);
        resolve(null);
      };

      reader.readAsDataURL(file);
    });
  }, []);

  // Limpar imagem
  const clearImage = useCallback(() => {
    setImageData(null);
  }, []);

  return {
    imageData,
    isProcessing,
    processImage,
    clearImage,
  };
};

// Encontrar cores dominantes usando k-means simplificado
function findDominantColors(
  colors: { r: number; g: number; b: number }[],
  k: number
): { r: number; g: number; b: number }[] {
  if (colors.length === 0) return [];

  // Amostragem para performance
  const sample = colors.filter((_, i) => i % Math.max(1, Math.floor(colors.length / 1000)) === 0);

  // Inicializar centróides aleatoriamente
  const centroids = sample.slice(0, k).map((c) => ({ ...c }));

  // Iterações de k-means
  for (let iter = 0; iter < 3; iter++) {
    // Atribuir pontos aos centróides mais próximos
    const clusters: { r: number; g: number; b: number }[][] = centroids.map(() => []);

    for (const color of sample) {
      let minDist = Infinity;
      let closestIdx = 0;

      for (let i = 0; i < centroids.length; i++) {
        const dist =
          Math.pow(color.r - centroids[i].r, 2) +
          Math.pow(color.g - centroids[i].g, 2) +
          Math.pow(color.b - centroids[i].b, 2);

        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }

      clusters[closestIdx].push(color);
    }

    // Atualizar centróides
    for (let i = 0; i < centroids.length; i++) {
      if (clusters[i].length > 0) {
        const avg = clusters[i].reduce(
          (acc, c) => ({
            r: acc.r + c.r,
            g: acc.g + c.g,
            b: acc.b + c.b,
          }),
          { r: 0, g: 0, b: 0 }
        );

        centroids[i] = {
          r: Math.round(avg.r / clusters[i].length),
          g: Math.round(avg.g / clusters[i].length),
          b: Math.round(avg.b / clusters[i].length),
        };
      }
    }
  }

  return centroids;
}

// Detectar bordas usando Sobel
function detectEdges(data: Uint8ClampedArray, width: number, height: number): number[] {
  const edges: number[] = [];
  const sobelX = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
  const sobelY = [-1, -2, -1, 0, 0, 0, 1, 2, 1];

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      let gx = 0;
      let gy = 0;

      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const idx = ((y + ky) * width + (x + kx)) * 4;
          const lum = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;

          const kernelIdx = (ky + 1) * 3 + (kx + 1);
          gx += lum * sobelX[kernelIdx];
          gy += lum * sobelY[kernelIdx];
        }
      }

      const magnitude = Math.sqrt(gx * gx + gy * gy);
      edges.push(magnitude);
    }
  }

  return edges;
}

// Obter cor em posição específica
export function getColorAt(imageData: ImageData, x: number, y: number): { r: number; g: number; b: number } {
  const idx = Math.floor(y) * imageData.width + Math.floor(x);
  if (idx < 0 || idx >= imageData.colors.length) {
    return { r: 0, g: 0, b: 0 };
  }
  return imageData.colors[idx];
}

// Obter luminância em posição específica
export function getLuminanceAt(imageData: ImageData, x: number, y: number): number {
  const idx = Math.floor(y) * imageData.width + Math.floor(x);
  if (idx < 0 || idx >= imageData.luminance.length) {
    return 0;
  }
  return imageData.luminance[idx];
}

// Obter borda em posição específica
export function getEdgeAt(imageData: ImageData, x: number, y: number): number {
  const idx = Math.floor(y) * (imageData.width - 2) + Math.floor(x);
  if (idx < 0 || idx >= imageData.edges.length) {
    return 0;
  }
  return imageData.edges[idx];
}

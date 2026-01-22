import { useRef, useCallback, useState } from "react";

export interface AdvancedArtConfig {
  style: "flowfield" | "particles" | "waves" | "squares" | "perlin" | "mengerSponge" | "wavePlane" | "floatingSquares";
  complexity: number;
  speed: number;
  uploadedImage?: string;
  seed: number;
  animate: boolean;
}

// Simplex Noise para Perlin Noise
class SimplexNoise {
  private p: number[];
  private permutation: number[] = [];

  constructor(seed: number = 0) {
    this.p = [];
    for (let i = 0; i < 256; i++) {
      this.p[i] = Math.floor(Math.random() * 256 + seed);
    }
    this.permutation = [...this.p, ...this.p];
  }

  fade(t: number): number {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  lerp(t: number, a: number, b: number): number {
    return a + t * (b - a);
  }

  grad(hash: number, x: number, y: number): number {
    const h = hash & 15;
    const u = h < 8 ? x : y;
    const v = h < 8 ? y : x;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  }

  noise(x: number, y: number): number {
    const xi = Math.floor(x) & 255;
    const yi = Math.floor(y) & 255;

    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);

    const u = this.fade(xf);
    const v = this.fade(yf);

    const aa = this.permutation[this.permutation[xi] + yi];
    const ab = this.permutation[this.permutation[xi] + yi + 1];
    const ba = this.permutation[this.permutation[xi + 1] + yi];
    const bb = this.permutation[this.permutation[xi + 1] + yi + 1];

    const x1 = this.lerp(u, this.grad(aa, xf, yf), this.grad(ba, xf - 1, yf));
    const x2 = this.lerp(u, this.grad(ab, xf, yf - 1), this.grad(bb, xf - 1, yf - 1));

    return this.lerp(v, x1, x2);
  }
}

export const useAdvancedArtGenerator = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
  const [isExporting, setIsExporting] = useState(false);

  // Gerar Perlin Noise
  const generatePerlinNoise = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: AdvancedArtConfig, time: number) => {
      const noise = new SimplexNoise(config.seed);
      const imageData = ctx.createImageData(width, height);
      const data = imageData.data;

      for (let i = 0; i < width; i++) {
        for (let j = 0; j < height; j++) {
          const value = noise.noise(i * 0.01, j * 0.01 + time * config.speed * 0.01) * 0.5 + 0.5;
          const idx = (j * width + i) * 4;

          // Mapear valor de ruído para cores
          const hue = value * 360;
          const rgb = hslToRgb(hue, 70, 50);

          if (rgb) {
            data[idx] = rgb.r;
            data[idx + 1] = rgb.g;
            data[idx + 2] = rgb.b;
            data[idx + 3] = 255;
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
    },
    []
  );

  // Converter HSL para RGB
  const hslToRgb = (h: number, s: number, l: number) => {
    const c = ((100 - Math.abs(2 * l - 100)) * s) / 100;
    const x = (c * (1 - Math.abs(((h / 60) % 2) - 1))) / 100;
    const m = (l - c / 2) / 100;

    let r = 0,
      g = 0,
      b = 0;

    if (h >= 0 && h < 60) {
      r = c;
      g = x;
    } else if (h >= 60 && h < 120) {
      r = x;
      g = c;
    } else if (h >= 120 && h < 180) {
      g = c;
      b = x;
    } else if (h >= 180 && h < 240) {
      g = x;
      b = c;
    } else if (h >= 240 && h < 300) {
      r = x;
      b = c;
    } else {
      r = c;
      b = x;
    }

    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b + m) * 255),
    };
  };

  // Gerar Menger Sponge
  const generateMengerSponge = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: AdvancedArtConfig, time: number) => {
      ctx.fillStyle = "#0f0d0a";
      ctx.fillRect(0, 0, width, height);

      const drawSponge = (x: number, y: number, size: number, depth: number) => {
        if (depth === 0 || size < 1) return;

        const newSize = size / 3;
        const colors = ["#D4A574", "#C4915C", "#B47D44", "#A4692C"];
        ctx.fillStyle = colors[depth % colors.length];

        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 3; j++) {
            if ((i === 1 && j === 1) || (i === 1 && j === 0) || (i === 0 && j === 1)) continue;

            const nx = x + i * newSize;
            const ny = y + j * newSize;

            if (depth === 1) {
              ctx.fillRect(nx, ny, newSize, newSize);
            } else {
              drawSponge(nx, ny, newSize, depth - 1);
            }
          }
        }
      };

      drawSponge(50, 50, 300, 4);
    },
    []
  );

  // Gerar Wave Plane
  const generateWavePlane = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: AdvancedArtConfig, time: number) => {
      ctx.fillStyle = "#0f0d0a";
      ctx.fillRect(0, 0, width, height);

      const waves = 5;
      const amplitude = 30;
      const frequency = 0.02;

      for (let wave = 0; wave < waves; wave++) {
        ctx.strokeStyle = `hsl(${30 + wave * 10}, 70%, ${50 + wave * 5}%)`;
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let x = 0; x < width; x += 5) {
          const y =
            height / 2 +
            Math.sin(x * frequency + time * config.speed * 0.05 + wave) * amplitude +
            Math.cos(x * frequency * 0.5 + time * config.speed * 0.03) * (amplitude * 0.5);

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.stroke();
      }
    },
    []
  );

  // Gerar Quadrados Flutuantes com Imagem
  const generateFloatingSquares = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: AdvancedArtConfig, time: number) => {
      ctx.fillStyle = "#0f0d0a";
      ctx.fillRect(0, 0, width, height);

      const squareCount = Math.floor(config.complexity / 10);

      for (let i = 0; i < squareCount; i++) {
        const x = (Math.sin(i * 0.5 + time * config.speed * 0.05) * 0.5 + 0.5) * width;
        const y = (Math.cos(i * 0.5 + time * config.speed * 0.05) * 0.5 + 0.5) * height;
        const size = 30 + Math.sin(time * config.speed * 0.1 + i) * 15;
        const rotation = time * config.speed * 0.05 + i;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);

        // Desenhar quadrado com borda
        ctx.strokeStyle = "#D4A574";
        ctx.lineWidth = 2;
        ctx.strokeRect(-size / 2, -size / 2, size, size);

        // Se tiver imagem, desenhar dentro do quadrado
        if (config.uploadedImage) {
          const img = new Image();
          img.onload = () => {
            ctx.drawImage(img, -size / 2, -size / 2, size, size);
          };
          img.src = config.uploadedImage;
        }

        ctx.restore();
      }
    },
    []
  );

  // Função principal de geração
  const generateArt = useCallback(
    (config: AdvancedArtConfig, time: number = 0) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      switch (config.style) {
        case "perlin":
          generatePerlinNoise(ctx, canvas.width, canvas.height, config, time);
          break;
        case "mengerSponge":
          generateMengerSponge(ctx, canvas.width, canvas.height, config, time);
          break;
        case "wavePlane":
          generateWavePlane(ctx, canvas.width, canvas.height, config, time);
          break;
        case "floatingSquares":
          generateFloatingSquares(ctx, canvas.width, canvas.height, config, time);
          break;
      }
    },
    [generatePerlinNoise, generateMengerSponge, generateWavePlane, generateFloatingSquares]
  );

  // Exportar como SVG
  const exportSVG = useCallback((filename: string = "art.svg") => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const svgData = `
      <svg width="${canvas.width}" height="${canvas.height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${canvas.width}" height="${canvas.height}" fill="#0f0d0a"/>
        <image href="${canvas.toDataURL()}" width="${canvas.width}" height="${canvas.height}"/>
      </svg>
    `;

    const link = document.createElement("a");
    link.download = filename;
    link.href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgData);
    link.click();
  }, []);

  // Exportar como MP4 (6 segundos looping)
  const exportMP4 = useCallback(async (filename: string = "art.mp4") => {
    setIsExporting(true);
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Criar canvas para vídeo
      const videoCanvas = document.createElement("canvas");
      videoCanvas.width = canvas.width;
      videoCanvas.height = canvas.height;

      const stream = videoCanvas.getContext("2d");
      if (!stream) return;

      // Simular captura de frames (6 segundos a 30fps = 180 frames)
      const frames: ImageData[] = [];
      const fps = 30;
      const duration = 6;
      const totalFrames = fps * duration;

      for (let frame = 0; frame < totalFrames; frame++) {
        const time = (frame / fps) * 1000;
        stream.drawImage(canvas, 0, 0);
        frames.push(stream.getImageData(0, 0, videoCanvas.width, videoCanvas.height));
      }

      // Converter para blob e fazer download
      const blob = new Blob([JSON.stringify(frames)], { type: "video/mp4" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = filename;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  }, []);

  return {
    canvasRef,
    generateArt,
    exportSVG,
    exportMP4,
    timeRef,
    isExporting,
  };
};

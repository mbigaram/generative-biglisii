import { useCallback, useRef, useEffect } from 'react';

export interface ArtConfig {
  style: 'flowfield' | 'fractal' | 'particles' | 'cellular' | 'perlin';
  complexity: number;
  scale: number;
  colorScheme: 'vibrant' | 'pastel' | 'monochrome' | 'sunset' | 'ocean' | 'forest' | 'neon';
  seed: number;
  speed: number;
  density: number;
}

interface Vector2 {
  x: number;
  y: number;
}

export const useArtGenerator = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const particlesRef = useRef<any[]>([]);

  // Gerador de números pseudo-aleatórios com seed
  const seededRandom = useCallback((initialSeed: number) => {
    let seed = initialSeed;
    return () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
  }, []);

  // Paletas de cores
  const colorPalettes = {
    vibrant: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#FF85A2', '#A8E6CF'],
    pastel: ['#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF', '#E0BBE4', '#FFDFD3', '#D4F1F4'],
    monochrome: ['#2C3E50', '#34495E', '#7F8C8D', '#95A5A6', '#BDC3C7', '#ECF0F1', '#1A1A1A', '#FFFFFF'],
    sunset: ['#FF6B9D', '#C44569', '#FFA07A', '#F67280', '#FD7272', '#FFD93D', '#FF8C42', '#FF6B35'],
    ocean: ['#0A2463', '#3E92CC', '#1E3A8A', '#2563EB', '#60A5FA', '#DBEAFE', '#00D9FF', '#0099FF'],
    forest: ['#2D6A4F', '#40916C', '#52B788', '#74C69D', '#95D5B2', '#B7E4C7', '#1B4332', '#081C15'],
    neon: ['#FF006E', '#FB5607', '#FFBE0B', '#8338EC', '#3A86FF', '#06FFA5', '#FF10F0', '#00F5FF'],
  };

  // Ruído Perlin simplificado
  const perlinNoise = useCallback((x: number, y: number, random: () => number) => {
    const xi = Math.floor(x) & 255;
    const yi = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);

    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);

    const n00 = random();
    const n10 = random();
    const n01 = random();
    const n11 = random();

    const nx0 = n00 + u * (n10 - n00);
    const nx1 = n01 + u * (n11 - n01);
    return nx0 + v * (nx1 - nx0);
  }, []);

  // Algoritmo 1: Flow Field
  const generateFlowField = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: ArtConfig) => {
      const random = seededRandom(config.seed);
      const colors = colorPalettes[config.colorScheme];

      // Fundo
      ctx.fillStyle = '#0a0e27';
      ctx.fillRect(0, 0, width, height);

      const gridSize = Math.max(5, 30 - config.complexity / 5);
      const particleCount = Math.floor((width * height) / (gridSize * gridSize)) * (config.density / 50);

      // Criar campo de fluxo
      const flowField: Vector2[][] = [];
      for (let y = 0; y < height; y += gridSize) {
        const row: Vector2[] = [];
        for (let x = 0; x < width; x += gridSize) {
          const angle = perlinNoise(x / 100, y / 100, random) * Math.PI * 2;
          row.push({
            x: Math.cos(angle),
            y: Math.sin(angle),
          });
        }
        flowField.push(row);
      }

      // Desenhar partículas seguindo o fluxo
      for (let i = 0; i < particleCount; i++) {
        let x = random() * width;
        let y = random() * height;
        const color = colors[Math.floor(random() * colors.length)];
        const speed = config.speed / 10;

        ctx.strokeStyle = color + '40';
        ctx.lineWidth = random() * 2 + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, y);

        for (let step = 0; step < 100; step++) {
          const gridX = Math.floor(x / gridSize);
          const gridY = Math.floor(y / gridSize);

          if (gridY < 0 || gridY >= flowField.length || gridX < 0 || gridX >= flowField[0].length) break;

          const flow = flowField[gridY][gridX];
          x += flow.x * speed;
          y += flow.y * speed;

          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    },
    [seededRandom, perlinNoise, colorPalettes]
  );

  // Algoritmo 2: Fractais (Mandelbrot simplificado)
  const generateFractal = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: ArtConfig) => {
      const colors = colorPalettes[config.colorScheme];
      const imageData = ctx.createImageData(width, height);
      const data = imageData.data;

      const maxIterations = Math.floor(config.complexity / 2) + 20;
      const zoom = config.scale / 100;
      const centerX = -0.5;
      const centerY = 0;

      for (let py = 0; py < height; py++) {
        for (let px = 0; px < width; px++) {
          const x = (px / width - 0.5) * zoom + centerX;
          const y = (py / height - 0.5) * zoom + centerY;

          let zx = 0;
          let zy = 0;
          let iterations = 0;

          while (zx * zx + zy * zy < 4 && iterations < maxIterations) {
            const temp = zx * zx - zy * zy + x;
            zy = 2 * zx * zy + y;
            zx = temp;
            iterations++;
          }

          const hue = (iterations / maxIterations) * 360;
          const color = colors[Math.floor((iterations / maxIterations) * (colors.length - 1))];
          const rgb = hexToRgb(color);

          const index = (py * width + px) * 4;
          data[index] = rgb.r;
          data[index + 1] = rgb.g;
          data[index + 2] = rgb.b;
          data[index + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
    },
    [colorPalettes]
  );

  // Algoritmo 3: Sistema de Partículas Avançado
  const generateParticles = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: ArtConfig) => {
      const random = seededRandom(config.seed);
      const colors = colorPalettes[config.colorScheme];

      ctx.fillStyle = '#0a0e27';
      ctx.fillRect(0, 0, width, height);

      const particleCount = Math.floor((config.density / 50) * 500);
      const particles = [];

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: random() * width,
          y: random() * height,
          vx: (random() - 0.5) * config.speed,
          vy: (random() - 0.5) * config.speed,
          radius: random() * 3 + 1,
          color: colors[Math.floor(random() * colors.length)],
          life: 1,
        });
      }

      particlesRef.current = particles;

      // Desenhar partículas
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.floor(p.life * 255).toString(16).padStart(2, '0');
        ctx.fill();

        // Glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Desenhar conexões
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    },
    [seededRandom, colorPalettes]
  );

  // Algoritmo 4: Autômato Celular
  const generateCellular = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: ArtConfig) => {
      const random = seededRandom(config.seed);
      const colors = colorPalettes[config.colorScheme];
      const cellSize = Math.max(2, 20 - config.complexity / 5);

      let grid: boolean[][] = [];
      const cols = Math.ceil(width / cellSize);
      const rows = Math.ceil(height / cellSize);

      // Inicializar grid aleatoriamente
      for (let y = 0; y < rows; y++) {
        grid[y] = [];
        for (let x = 0; x < cols; x++) {
          grid[y][x] = random() > 0.5;
        }
      }

      // Aplicar regras de Conway
      for (let gen = 0; gen < Math.floor(config.complexity / 10); gen++) {
        const newGrid = grid.map((row) => [...row]);

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            let neighbors = 0;
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;
                const ny = (y + dy + rows) % rows;
                const nx = (x + dx + cols) % cols;
                if (grid[ny][nx]) neighbors++;
              }
            }

            if (grid[y][x]) {
              newGrid[y][x] = neighbors === 2 || neighbors === 3;
            } else {
              newGrid[y][x] = neighbors === 3;
            }
          }
        }
        grid = newGrid;
      }

      // Desenhar
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (grid[y][x]) {
            const color = colors[Math.floor((x + y) / 2) % colors.length];
            ctx.fillStyle = color;
            ctx.fillRect(x * cellSize, y * cellSize, cellSize - 1, cellSize - 1);
          }
        }
      }
    },
    [seededRandom, colorPalettes]
  );

  // Algoritmo 5: Ruído Perlin com Gradientes
  const generatePerlin = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: ArtConfig) => {
      const random = seededRandom(config.seed);
      const colors = colorPalettes[config.colorScheme];
      const imageData = ctx.createImageData(width, height);
      const data = imageData.data;

      const scale = config.scale / 50;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const value = perlinNoise(x * scale, y * scale, random);
          const normalized = (value + 1) / 2;
          const colorIndex = Math.floor(normalized * (colors.length - 1));
          const color = hexToRgb(colors[colorIndex]);

          const index = (y * width + x) * 4;
          data[index] = color.r;
          data[index + 1] = color.g;
          data[index + 2] = color.b;
          data[index + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
    },
    [seededRandom, perlinNoise, colorPalettes]
  );

  // Função auxiliar para converter hex para RGB
  const hexToRgb = useCallback((hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 0, g: 0, b: 0 };
  }, []);

  // Função principal para gerar arte
  const generateArt = useCallback(
    (config: ArtConfig) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;

      switch (config.style) {
        case 'flowfield':
          generateFlowField(ctx, width, height, config);
          break;
        case 'fractal':
          generateFractal(ctx, width, height, config);
          break;
        case 'particles':
          generateParticles(ctx, width, height, config);
          break;
        case 'cellular':
          generateCellular(ctx, width, height, config);
          break;
        case 'perlin':
          generatePerlin(ctx, width, height, config);
          break;
      }
    },
    [generateFlowField, generateFractal, generateParticles, generateCellular, generatePerlin]
  );

  // Exportar arte
  const exportArt = useCallback((filename: string = 'artwork.png') => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, []);

  // Copiar para clipboard
  const copyToClipboard = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const blob = await new Promise<Blob>((resolve) => canvas.toBlob((blob) => resolve(blob!)));
      await navigator.clipboard.write([
        new ClipboardItem({
          'image/png': blob,
        }),
      ]);
      return true;
    } catch (err) {
      console.error('Failed to copy:', err);
      return false;
    }
  }, []);

  return {
    canvasRef,
    generateArt,
    exportArt,
    copyToClipboard,
  };
};

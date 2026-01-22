import { ImageData, getLuminanceAt, getColorAt, getEdgeAt } from "@/hooks/useImageProcessor";

/**
 * Integra dados de imagem com algoritmos generativos
 */

export interface AlgorithmConfig {
  imageData?: ImageData;
  complexity: number;
  speed: number;
  time: number;
  canvas: HTMLCanvasElement;
}

// Flow Field baseado em imagem
export function drawImageFlowField(config: AlgorithmConfig, ctx: CanvasRenderingContext2D) {
  const { imageData, complexity, speed, time, canvas } = config;

  if (!imageData) {
    // Flow field normal
    for (let i = 0; i < complexity; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const angle = Math.sin(x * 0.01 + time * speed * 0.1) * Math.PI;
      const length = 20 + Math.sin(y * 0.01 + time * speed * 0.1) * 10;

      ctx.strokeStyle = "#D4A574";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
      ctx.stroke();
    }
    return;
  }

  // Flow field com influência de imagem
  const scale = Math.min(canvas.width / imageData.width, canvas.height / imageData.height);

  for (let i = 0; i < complexity; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;

    // Mapear para coordenadas da imagem
    const imgX = x / scale;
    const imgY = y / scale;

    // Obter luminância da imagem
    const lum = getLuminanceAt(imageData, imgX, imgY);
    const color = getColorAt(imageData, imgX, imgY);

    // Ângulo influenciado pela luminância
    const angle = (Math.sin(x * 0.01 + time * speed * 0.1) + lum * Math.PI) * Math.PI;
    const length = 20 + Math.sin(y * 0.01 + time * speed * 0.1) * 10 + lum * 10;

    ctx.strokeStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    ctx.lineWidth = 1 + lum * 2;
    ctx.globalAlpha = 0.5 + lum * 0.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// Partículas baseadas em imagem
export function drawImageParticles(config: AlgorithmConfig, ctx: CanvasRenderingContext2D) {
  const { imageData, complexity, speed, time, canvas } = config;

  if (!imageData) {
    // Partículas normais
    for (let i = 0; i < complexity / 2; i++) {
      const x = (Math.sin(i * 0.1 + time * speed * 0.05) * 0.5 + 0.5) * canvas.width;
      const y = (Math.cos(i * 0.1 + time * speed * 0.05) * 0.5 + 0.5) * canvas.height;
      const size = 2 + Math.sin(time * speed * 0.1 + i) * 2;

      ctx.fillStyle = "#C4915C";
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  // Partículas com cores de imagem
  const scale = Math.min(canvas.width / imageData.width, canvas.height / imageData.height);

  for (let i = 0; i < complexity / 2; i++) {
    const x = (Math.sin(i * 0.1 + time * speed * 0.05) * 0.5 + 0.5) * canvas.width;
    const y = (Math.cos(i * 0.1 + time * speed * 0.05) * 0.5 + 0.5) * canvas.height;

    const imgX = x / scale;
    const imgY = y / scale;
    const color = getColorAt(imageData, imgX, imgY);
    const lum = getLuminanceAt(imageData, imgX, imgY);
    const size = 2 + Math.sin(time * speed * 0.1 + i) * 2 + lum * 3;

    ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    ctx.globalAlpha = lum;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// Ondas baseadas em imagem
export function drawImageWaves(config: AlgorithmConfig, ctx: CanvasRenderingContext2D) {
  const { imageData, speed, time, canvas } = config;

  if (!imageData) {
    // Ondas normais
    ctx.strokeStyle = "#B47D44";
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x += 5) {
        const y = 100 + i * 60 + Math.sin(x * 0.01 + time * speed * 0.1) * 30;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    return;
  }

  // Ondas com influência de imagem
  const scale = Math.min(canvas.width / imageData.width, canvas.height / imageData.height);
  const dominantColor = imageData.dominantColors[0] || { r: 212, g: 165, b: 116 };

  for (let waveIdx = 0; waveIdx < 5; waveIdx++) {
    ctx.strokeStyle = `rgb(${dominantColor.r}, ${dominantColor.g}, ${dominantColor.b})`;
    ctx.lineWidth = 2;
    ctx.beginPath();

    for (let x = 0; x < canvas.width; x += 5) {
      const imgX = x / scale;
      const lum = getLuminanceAt(imageData, imgX, waveIdx * 20);

      const y =
        100 +
        waveIdx * 60 +
        Math.sin(x * 0.01 + time * speed * 0.1) * 30 +
        lum * 20;

      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

// Quadrados baseados em imagem
export function drawImageSquares(config: AlgorithmConfig, ctx: CanvasRenderingContext2D) {
  const { imageData, complexity, speed, time, canvas } = config;

  if (!imageData) {
    // Quadrados normais
    for (let i = 0; i < complexity / 5; i++) {
      const x = (Math.sin(i * 0.5 + time * speed * 0.05) * 0.5 + 0.5) * canvas.width;
      const y = (Math.cos(i * 0.5 + time * speed * 0.05) * 0.5 + 0.5) * canvas.height;
      const size = 10 + Math.sin(time * speed * 0.1 + i) * 5;
      const rotation = time * speed * 0.05 + i;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = "#A4692C";
      ctx.fillRect(-size / 2, -size / 2, size, size);
      ctx.restore();
    }
    return;
  }

  // Quadrados com cores de imagem
  const scale = Math.min(canvas.width / imageData.width, canvas.height / imageData.height);

  for (let i = 0; i < complexity / 5; i++) {
    const x = (Math.sin(i * 0.5 + time * speed * 0.05) * 0.5 + 0.5) * canvas.width;
    const y = (Math.cos(i * 0.5 + time * speed * 0.05) * 0.5 + 0.5) * canvas.height;

    const imgX = x / scale;
    const imgY = y / scale;
    const color = getColorAt(imageData, imgX, imgY);
    const lum = getLuminanceAt(imageData, imgX, imgY);
    const size = 10 + Math.sin(time * speed * 0.1 + i) * 5 + lum * 10;
    const rotation = time * speed * 0.05 + i;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    ctx.globalAlpha = 0.7 + lum * 0.3;
    ctx.fillRect(-size / 2, -size / 2, size, size);
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}

// Perlin Noise baseado em imagem
export function drawImagePerlin(config: AlgorithmConfig, ctx: CanvasRenderingContext2D) {
  const { imageData, complexity, time, canvas } = config;

  if (!imageData) {
    // Perlin normal
    for (let i = 0; i < complexity; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const value = Math.sin(x * 0.01 + time * 0.01) * Math.cos(y * 0.01 + time * 0.01);
      const hue = (value * 0.5 + 0.5) * 60 + 30;

      ctx.fillStyle = `hsl(${hue}, 70%, 50%)`;
      ctx.fillRect(x, y, 2, 2);
    }
    return;
  }

  // Perlin com overlay de imagem
  const scale = Math.min(canvas.width / imageData.width, canvas.height / imageData.height);

  for (let i = 0; i < complexity; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;

    const imgX = x / scale;
    const imgY = y / scale;
    const color = getColorAt(imageData, imgX, imgY);
    const lum = getLuminanceAt(imageData, imgX, imgY);

    ctx.fillStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    ctx.globalAlpha = lum * 0.8;
    ctx.fillRect(x, y, 2, 2);
    ctx.globalAlpha = 1;
  }
}

// Menger Sponge baseado em imagem
export function drawImageMengerSponge(config: AlgorithmConfig, ctx: CanvasRenderingContext2D) {
  const { imageData, time, canvas } = config;
  const scale = imageData ? Math.min(canvas.width / imageData.width, canvas.height / imageData.height) : 1;

  const drawSponge = (x: number, y: number, size: number, depth: number) => {
    if (depth === 0 || size < 1) return;

    const newSize = size / 3;
    let colorIdx = depth % (imageData?.dominantColors.length || 1);
    if (!imageData) colorIdx = 0;

    const colors = imageData
      ? imageData.dominantColors.map((c) => `rgb(${c.r}, ${c.g}, ${c.b})`)
      : ["#D4A574", "#C4915C", "#B47D44", "#A4692C"];

    ctx.fillStyle = colors[colorIdx] || "#D4A574";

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

  drawSponge(50, 50, 300, 3 + Math.floor(time * 0.01) % 2);
}

// Wave Plane baseado em imagem
export function drawImageWavePlane(config: AlgorithmConfig, ctx: CanvasRenderingContext2D) {
  const { imageData, speed, time, canvas } = config;
  const waves = 5;
  const amplitude = 30;
  const frequency = 0.02;

  if (!imageData) {
    // Wave Plane normal
    for (let wave = 0; wave < waves; wave++) {
      ctx.strokeStyle = `hsl(${30 + wave * 10}, 70%, ${50 + wave * 5}%)`;
      ctx.lineWidth = 2;
      ctx.beginPath();

      for (let x = 0; x < canvas.width; x += 5) {
        const y =
          canvas.height / 2 +
          Math.sin(x * frequency + time * speed * 0.05 + wave) * amplitude +
          Math.cos(x * frequency * 0.5 + time * speed * 0.03) * (amplitude * 0.5);

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.stroke();
    }
    return;
  }

  // Wave Plane com cores de imagem
  const scale = Math.min(canvas.width / imageData.width, canvas.height / imageData.height);

  for (let wave = 0; wave < waves; wave++) {
    const colorIdx = wave % imageData.dominantColors.length;
    const color = imageData.dominantColors[colorIdx];
    ctx.strokeStyle = `rgb(${color.r}, ${color.g}, ${color.b})`;
    ctx.lineWidth = 2;
    ctx.beginPath();

    for (let x = 0; x < canvas.width; x += 5) {
      const imgX = x / scale;
      const lum = getLuminanceAt(imageData, imgX, wave * 20);

      const y =
        canvas.height / 2 +
        Math.sin(x * frequency + time * speed * 0.05 + wave) * amplitude +
        Math.cos(x * frequency * 0.5 + time * speed * 0.03) * (amplitude * 0.5) +
        lum * 20;

      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.stroke();
  }
}

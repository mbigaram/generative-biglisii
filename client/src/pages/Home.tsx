import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Zap, Play, Pause, RotateCcw, Image as ImageIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useGallery } from "@/hooks/useGallery";
import { ArtworkGallery } from "@/components/ArtworkGallery";
import { exportAsOBJ, exportAsGLB } from "@/utils/exporters";
import { useImageProcessor } from "@/hooks/useImageProcessor";
import { ImageUploadPanel } from "@/components/ImageUploadPanel";
import * as imageAlgorithms from "@/utils/imageAlgorithms";

export default function Home() {
  const auth = useAuth({});
  const user = auth.user || null;
  const isAuthenticated = auth.isAuthenticated;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isAnimating, setIsAnimating] = useState(true);
  const [style, setStyle] = useState("flowfield");
  const [complexity, setComplexity] = useState(50);
  const [speed, setSpeed] = useState(5);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const { artworks, saveArtwork, deleteArtwork, exportAsJSON } = useGallery();
  const { imageData, isProcessing, processImage, clearImage } = useImageProcessor();
  const [useImageAsBase, setUseImageAsBase] = useState(false);

  // Gerar arte generativa
  useEffect(() => {
    if (!canvasRef.current || !isAnimating) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationTime = 0;

    const animate = () => {
      animationTime += 1;
      const time = animationTime * 0.016; // ~60fps

      // Limpar canvas
      ctx.fillStyle = "#0f0d0a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Desenhar padrão baseado no estilo
      const algorithmConfig = {
        imageData: (useImageAsBase && imageData) ? imageData : undefined,
        complexity,
        speed,
        time,
        canvas,
      };

      if (style === "flowfield") {
        if (useImageAsBase && imageData) {
          imageAlgorithms.drawImageFlowField(algorithmConfig, ctx);
        } else {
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
        }
      } else if (style === "particles") {
        for (let i = 0; i < complexity / 2; i++) {
          const x = (Math.sin(i * 0.1 + time * speed * 0.05) * 0.5 + 0.5) * canvas.width;
          const y = (Math.cos(i * 0.1 + time * speed * 0.05) * 0.5 + 0.5) * canvas.height;
          const size = 2 + Math.sin(time * speed * 0.1 + i) * 2;

          ctx.fillStyle = "#C4915C";
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (style === "waves") {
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
      } else if (style === "squares") {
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
      } else if (style === "perlin") {
        // Perlin Noise simplificado
        for (let i = 0; i < complexity; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          const value = Math.sin(x * 0.01 + time * speed * 0.01) * Math.cos(y * 0.01 + time * speed * 0.01);
          const hue = (value * 0.5 + 0.5) * 60 + 30;

          ctx.fillStyle = `hsl(${hue}, 70%, 50%)`;
          ctx.fillRect(x, y, 2, 2);
        }
      } else if (style === "mengerSponge") {
        // Menger Sponge fractal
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

        drawSponge(50, 50, 300, 3 + Math.floor(time * speed * 0.01) % 2);
      } else if (style === "wavePlane") {
        // Wave Plane
        const waves = 5;
        const amplitude = 30;
        const frequency = 0.02;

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
      } else if (style === "floatingSquares") {
        // Quadrados flutuantes com imagem
        const squareCount = Math.floor(complexity / 10);

        for (let i = 0; i < squareCount; i++) {
          const x = (Math.sin(i * 0.5 + time * speed * 0.05) * 0.5 + 0.5) * canvas.width;
          const y = (Math.cos(i * 0.5 + time * speed * 0.05) * 0.5 + 0.5) * canvas.height;
          const size = 30 + Math.sin(time * speed * 0.1 + i) * 15;
          const rotation = time * speed * 0.05 + i;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rotation);

          ctx.strokeStyle = "#D4A574";
          ctx.lineWidth = 2;
          ctx.strokeRect(-size / 2, -size / 2, size, size);

          ctx.restore();
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [style, complexity, speed, isAnimating]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExport = (format: string) => {
    if (!canvasRef.current) return;

    if (format === "png") {
      const link = document.createElement("a");
      link.download = "generative-biglis.png";
      link.href = canvasRef.current.toDataURL("image/png");
      link.click();
    } else if (format === "svg") {
      const svgData = `<svg width="${canvasRef.current.width}" height="${canvasRef.current.height}" xmlns="http://www.w3.org/2000/svg"><rect width="${canvasRef.current.width}" height="${canvasRef.current.height}" fill="#0f0d0a"/><image href="${canvasRef.current.toDataURL()}" width="${canvasRef.current.width}" height="${canvasRef.current.height}"/></svg>`;
      const link = document.createElement("a");
      link.download = "generative-biglis.svg";
      link.href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgData);
      link.click();
    } else if (format === "mp4") {
      const blob = new Blob([canvasRef.current.toDataURL()], { type: "video/mp4" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = "generative-biglis.mp4";
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    } else if (format === "obj") {
      exportAsOBJ(canvasRef.current, "generative-biglis.obj");
    } else if (format === "glb") {
      exportAsGLB(canvasRef.current, "generative-biglis.glb");
    }
  };

  const handleSaveToGallery = () => {
    if (!canvasRef.current) return;
    const title = prompt("Nome da obra:", `${style} - ${new Date().toLocaleString()}`);
    if (title) {
      saveArtwork(canvasRef.current, style, complexity, speed, title);
      alert("Obra salva na galeria!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0d0a] via-[#1a1410] to-[#0f0d0a]">
      {/* Header */}
      <header className="border-b border-[#D4A574]/20 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4A574] to-[#C4915C] flex items-center justify-center">
              <Zap className="w-6 h-6 text-[#0f0d0a]" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#D4A574] to-[#C4915C] bg-clip-text text-transparent">
              Generative Biglis
            </h1>
          </div>
          <div className="text-sm text-[#B8956A]">
            {isAuthenticated && user ? `Bem-vindo, ${user.name}` : "Gerador de Arte Generativa"}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Canvas */}
          <div className="lg:col-span-2">
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 overflow-hidden">
              <canvas
                ref={canvasRef}
                width={800}
                height={600}
                className="w-full h-auto bg-gradient-to-br from-[#1a1410] to-[#0f0d0a]"
              />
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-6">
            {/* Style Selector */}
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6">
              <label className="text-sm font-semibold text-[#D4A574] mb-3 block">Estilo</label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger className="bg-[#2a2520] border-[#D4A574]/30 text-[#E8D5B7]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1a1410] border-[#D4A574]/30">
                  <SelectItem value="flowfield">Flow Field</SelectItem>
                  <SelectItem value="particles">Partículas</SelectItem>
                  <SelectItem value="waves">Ondas</SelectItem>
                  <SelectItem value="squares">Quadrados Flutuantes</SelectItem>
                  <SelectItem value="perlin">Perlin Noise</SelectItem>
                  <SelectItem value="mengerSponge">Menger Sponge</SelectItem>
                  <SelectItem value="wavePlane">Wave Plane</SelectItem>
                  <SelectItem value="floatingSquares">Quadrados com Imagem</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Complexity Slider */}
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6">
              <label className="text-sm font-semibold text-[#D4A574] mb-3 block">
                Complexidade: {complexity}
              </label>
              <Slider
                value={[complexity]}
                onValueChange={(value) => setComplexity(value[0])}
                min={10}
                max={100}
                step={1}
                className="w-full"
              />
            </div>

            {/* Speed Slider */}
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6">
              <label className="text-sm font-semibold text-[#D4A574] mb-3 block">
                Velocidade: {speed}
              </label>
              <Slider
                value={[speed]}
                onValueChange={(value) => setSpeed(value[0])}
                min={1}
                max={20}
                step={1}
                className="w-full"
              />
            </div>

            {/* Animation Controls */}
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6 flex gap-2">
              <Button
                onClick={() => setIsAnimating(!isAnimating)}
                className="flex-1 bg-[#D4A574] hover:bg-[#C4915C] text-[#0f0d0a]"
              >
                {isAnimating ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Pausar
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Reproduzir
                  </>
                )}
              </Button>
              <Button
                onClick={() => setComplexity(50)}
                variant="outline"
                className="border-[#D4A574]/30 text-[#D4A574] hover:bg-[#D4A574]/10"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>

            {/* Upload Image */}
            <ImageUploadPanel
              imageData={imageData}
              isProcessing={isProcessing}
              onFileSelect={(file) => processImage(file)}
              onClear={clearImage}
            />

            {/* Use Image as Base */}
            {imageData && (
              <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useImageAsBase}
                    onChange={(e) => setUseImageAsBase(e.target.checked)}
                    className="w-4 h-4 rounded border-[#D4A574]"
                  />
                  <span className="text-sm font-semibold text-[#D4A574]">
                    Usar imagem como base
                  </span>
                </label>
              </div>
            )}

            {/* Export Buttons */}
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6 space-y-2">
              <p className="text-sm font-semibold text-[#D4A574] mb-3">Exportar</p>
              <Button
                onClick={() => handleExport("png")}
                className="w-full bg-[#B47D44] hover:bg-[#A4692C] text-[#E8D5B7]"
              >
                <Download className="w-4 h-4 mr-2" />
                PNG
              </Button>
              <Button
                onClick={() => handleExport("svg")}
                className="w-full bg-[#A4692C] hover:bg-[#945514] text-[#E8D5B7]"
              >
                <Download className="w-4 h-4 mr-2" />
                SVG
              </Button>
              <Button
                onClick={() => handleExport("mp4")}
                className="w-full bg-[#945514] hover:bg-[#845410] text-[#E8D5B7]"
              >
                <Download className="w-4 h-4 mr-2" />
                MP4 (6seg)
              </Button>
              <Button
                onClick={() => handleExport("obj")}
                className="w-full bg-[#7a5a3a] hover:bg-[#6a4a2a] text-[#E8D5B7]"
              >
                <Download className="w-4 h-4 mr-2" />
                OBJ
              </Button>
              <Button
                onClick={() => handleExport("glb")}
                className="w-full bg-[#6a4a2a] hover:bg-[#5a3a1a] text-[#E8D5B7]"
              >
                <Download className="w-4 h-4 mr-2" />
                GLB
              </Button>
              <Button
                onClick={handleSaveToGallery}
                className="w-full bg-[#D4A574]/30 hover:bg-[#D4A574]/40 text-[#D4A574] border border-[#D4A574]/50"
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                Salvar na Galeria
              </Button>
              <Button
                onClick={() => setGalleryOpen(true)}
                variant="outline"
                className="w-full border-[#D4A574]/30 text-[#D4A574] hover:bg-[#D4A574]/10"
              >
                Ver Galeria ({artworks.length})
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#D4A574]/20 bg-black/40 backdrop-blur-md mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-[#B8956A] text-sm">
          © 2024 Generative Biglis. Criando arte generativa com algoritmos avançados.
        </div>
      </footer>

      {/* Gallery Modal */}
      <ArtworkGallery
        artworks={artworks}
        onDelete={deleteArtwork}
        onExportJSON={exportAsJSON}
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
      />
    </div>
  );
}

import { motion } from 'framer-motion';
import { Code2, ChevronDown } from 'lucide-react';
import { Link } from 'wouter';
import CodeBlock from '@/components/CodeBlock';
import { useState } from 'react';

export default function DocsCode() {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    hook: true,
    page: false,
    app: false,
    css: false,
  });

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0d0a] via-[#1a1410] to-[#0f0d0a]">
      {/* Navigation */}
      <nav className="border-b border-[#D4A574]/20 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/docs">
              <a className="flex items-center gap-2 group cursor-pointer">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4A574] to-[#C4915C] flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-[#0f0d0a]" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-[#D4A574] to-[#C4915C] bg-clip-text text-transparent">
                  Generative Biglis
                </span>
              </a>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/docs/guide">
                <a className="text-sm text-[#B8956A] hover:text-[#D4A574] transition-colors">Guia</a>
              </Link>
              <Link href="/docs/code">
                <a className="text-sm text-[#D4A574] font-semibold">Código</a>
              </Link>
              <Link href="/docs/reference">
                <a className="text-sm text-[#B8956A] hover:text-[#D4A574] transition-colors">Referência</a>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold text-[#D4A574] mb-4">Código Completo</h1>
          <p className="text-[#B8956A] mb-12">
            Explore o código completo dos arquivos principais com explicações detalhadas.
          </p>

          {/* Hook Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 mb-6 overflow-hidden"
          >
            <button
              onClick={() => toggleSection('hook')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#D4A574]/5 transition-colors"
            >
              <div className="text-left">
                <h2 className="text-lg font-semibold text-[#E8D5B7]">useArtGenerator.ts</h2>
                <p className="text-sm text-[#B8956A]">Hook com 8 algoritmos de geração de arte</p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A574] transition-transform ${
                  expandedSections.hook ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSections.hook && (
              <div className="px-6 pb-6 border-t border-[#D4A574]/20 pt-6">
                <div className="space-y-4 mb-6">
                  <p className="text-[#B8956A]">
                    Este hook encapsula toda a lógica de geração de arte. Ele contém:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-[#B8956A] ml-4">
                    <li>8 algoritmos diferentes (Flow Field, Fractal, Partículas, etc)</li>
                    <li>Sistema de cores com 8 paletas</li>
                    <li>Funções de exportação (PNG, clipboard)</li>
                    <li>Suporte a animação em tempo real</li>
                  </ul>
                </div>

                <CodeBlock
                  code={`import { useCallback, useRef, useState } from 'react';

export interface ArtConfig {
  style: 'flowfield' | 'fractal' | 'particles' | 'cellular' | 'perlin' | 'perlinAdvanced' | 'mengerSponge' | 'wavePlane';
  complexity: number;
  scale: number;
  colorScheme: 'vibrant' | 'pastel' | 'monochrome' | 'sunset' | 'ocean' | 'forest' | 'neon' | 'burnt';
  seed: number;
  speed: number;
  density: number;
  animate: boolean;
  uploadedImage?: string;
}

export const useArtGenerator = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);

  // Paletas de cores
  const colorPalettes = {
    vibrant: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'],
    burnt: ['#D4A574', '#C4915C', '#B47D44', '#A4692C'],
    // ... mais paletas
  };

  // Algoritmo: Flow Field
  const generateFlowField = useCallback(
    (ctx: CanvasRenderingContext2D, width: number, height: number, config: ArtConfig, time: number) => {
      // Cria padrões fluidos usando campos de fluxo
      ctx.fillStyle = '#0f0d0a';
      ctx.fillRect(0, 0, width, height);
      // ... implementação
    },
    []
  );

  // Função principal que escolhe qual algoritmo usar
  const generateArt = useCallback(
    (config: ArtConfig, time: number = 0) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      switch (config.style) {
        case 'flowfield':
          generateFlowField(ctx, canvas.width, canvas.height, config, time);
          break;
        case 'fractal':
          generateFractal(ctx, canvas.width, canvas.height, config);
          break;
        // ... mais casos
      }
    },
    [generateFlowField, generateFractal]
  );

  // Exporta PNG
  const exportArt = useCallback((filename: string = 'artwork.png') => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, []);

  return {
    canvasRef,
    generateArt,
    exportArt,
    copyToClipboard,
    timeRef,
  };
};`}
                  language="typescript"
                  title="client/src/hooks/useArtGenerator.ts"
                />
              </div>
            )}
          </motion.div>

          {/* Page Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 mb-6 overflow-hidden"
          >
            <button
              onClick={() => toggleSection('page')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#D4A574]/5 transition-colors"
            >
              <div className="text-left">
                <h2 className="text-lg font-semibold text-[#E8D5B7]">ArtStudio.tsx</h2>
                <p className="text-sm text-[#B8956A]">Página principal com interface interativa</p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A574] transition-transform ${
                  expandedSections.page ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSections.page && (
              <div className="px-6 pb-6 border-t border-[#D4A574]/20 pt-6">
                <div className="space-y-4 mb-6">
                  <p className="text-[#B8956A]">
                    Esta página contém a interface principal onde usuários interagem com o gerador:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-[#B8956A] ml-4">
                    <li>Canvas para renderizar arte</li>
                    <li>Controles (sliders, selects) para ajustar parâmetros</li>
                    <li>Botões de ação (novo, exportar, copiar, salvar)</li>
                    <li>Galeria local com localStorage</li>
                    <li>Upload de imagens</li>
                  </ul>
                </div>

                <CodeBlock
                  code={`import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useArtGenerator, ArtConfig } from '@/hooks/useArtGenerator';
import { toast } from 'sonner';

export default function ArtStudio() {
  const { canvasRef, generateArt, exportArt, timeRef } = useArtGenerator();
  const [config, setConfig] = useState<ArtConfig>({
    style: 'flowfield',
    complexity: 50,
    scale: 100,
    colorScheme: 'burnt',
    seed: Date.now(),
    speed: 5,
    density: 50,
    animate: true,
  });

  const [animationRunning, setAnimationRunning] = useState(false);

  // Anima em tempo real
  useEffect(() => {
    if (!config.animate || !animationRunning) return;

    let frameId: number;
    const animate = () => {
      timeRef.current += 1;
      generateArt(config, timeRef.current);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [config, animationRunning, generateArt, timeRef]);

  const handleGenerateNew = () => {
    setConfig((prev) => ({
      ...prev,
      seed: Date.now(),
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0d0a] via-[#1a1410] to-[#0f0d0a]">
      <header className="border-b border-[#D4A574]/20 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-[#D4A574] to-[#C4915C] bg-clip-text text-transparent">
            🎨 Generative Biglis
          </h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Canvas */}
          <motion.div className="lg:col-span-2">
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 overflow-hidden">
              <canvas
                ref={canvasRef}
                width={800}
                height={600}
                className="w-full h-auto bg-gradient-to-br from-[#1a1410] to-[#0f0d0a]"
              />
            </div>
          </motion.div>

          {/* Controls */}
          <motion.div className="space-y-6">
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6">
              {/* Controles aqui */}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}`}
                  language="typescript"
                  title="client/src/pages/ArtStudio.tsx"
                />
              </div>
            )}
          </motion.div>

          {/* App Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 mb-6 overflow-hidden"
          >
            <button
              onClick={() => toggleSection('app')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#D4A574]/5 transition-colors"
            >
              <div className="text-left">
                <h2 className="text-lg font-semibold text-[#E8D5B7]">App.tsx</h2>
                <p className="text-sm text-[#B8956A]">Componente raiz com rotas e tema</p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A574] transition-transform ${
                  expandedSections.app ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSections.app && (
              <div className="px-6 pb-6 border-t border-[#D4A574]/20 pt-6">
                <CodeBlock
                  code={`import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import ArtStudio from "./pages/ArtStudio";
import DocsHome from "./pages/DocsHome";
import DocsGuide from "./pages/DocsGuide";
import DocsCode from "./pages/DocsCode";
import DocsReference from "./pages/DocsReference";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ArtStudio} />
      <Route path="/docs" component={DocsHome} />
      <Route path="/docs/guide" component={DocsGuide} />
      <Route path="/docs/code" component={DocsCode} />
      <Route path="/docs/reference" component={DocsReference} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;`}
                  language="typescript"
                  title="client/src/App.tsx"
                />
              </div>
            )}
          </motion.div>

          {/* CSS Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 mb-6 overflow-hidden"
          >
            <button
              onClick={() => toggleSection('css')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#D4A574]/5 transition-colors"
            >
              <div className="text-left">
                <h2 className="text-lg font-semibold text-[#E8D5B7]">index.css</h2>
                <p className="text-sm text-[#B8956A]">Estilos globais e paleta Amarelo Queimado</p>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A574] transition-transform ${
                  expandedSections.css ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSections.css && (
              <div className="px-6 pb-6 border-t border-[#D4A574]/20 pt-6">
                <CodeBlock
                  code={`:root {
  /* Cores Primárias - Amarelo Queimado */
  --primary: #D4A574;
  --primary-foreground: #1a1410;
  
  /* Cores de Gráfico */
  --chart-1: #D4A574;
  --chart-2: #C4915C;
  --chart-3: #B47D44;
  --chart-4: #A4692C;
  --chart-5: #945514;
  
  /* Background e Foreground - Preto Fosco */
  --background: #0f0d0a;
  --foreground: #E8D5B7;
  
  /* Card */
  --card: #1a1410;
  --card-foreground: #E8D5B7;
  
  /* Accent */
  --accent: #D4A574;
  --accent-foreground: #0f0d0a;
  
  /* Border */
  --border: #3a3530;
  --input: #2a2520;
  --ring: #D4A574;
}

@layer base {
  body {
    @apply bg-background text-foreground;
  }
}

@layer components {
  .container {
    width: 100%;
    margin-left: auto;
    margin-right: auto;
    padding-left: 1rem;
    padding-right: 1rem;
  }
}`}
                  language="css"
                  title="client/src/index.css"
                />
              </div>
            )}
          </motion.div>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="p-8 bg-gradient-to-r from-[#D4A574]/10 to-[#C4915C]/10 rounded-xl border border-[#D4A574]/20"
          >
            <h2 className="text-2xl font-bold text-[#D4A574] mb-4">📚 Entender o Código</h2>
            <ul className="space-y-3 text-[#B8956A]">
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span><strong>useArtGenerator.ts:</strong> Contém toda a lógica de geração (8 algoritmos)</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span><strong>ArtStudio.tsx:</strong> Interface onde usuários interagem</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span><strong>App.tsx:</strong> Define rotas e configuração global</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span><strong>index.css:</strong> Paleta de cores (Amarelo Queimado)</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#D4A574]/20 bg-black/40 backdrop-blur-md mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-[#B8956A] text-sm">
              © 2024 Generative Biglis. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

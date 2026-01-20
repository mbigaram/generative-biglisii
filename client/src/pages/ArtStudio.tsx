import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Copy, RefreshCw, Settings2, Save, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useArtGenerator, ArtConfig } from '@/hooks/useArtGenerator';
import { toast } from 'sonner';

export default function ArtStudio() {
  const { canvasRef, generateArt, exportArt, copyToClipboard } = useArtGenerator();
  const [config, setConfig] = useState<ArtConfig>({
    style: 'flowfield',
    complexity: 50,
    scale: 100,
    colorScheme: 'vibrant',
    seed: Date.now(),
    speed: 5,
    density: 50,
  });

  const [gallery, setGallery] = useState<Array<{ id: string; data: string; config: ArtConfig }>>([]);
  const [showGallery, setShowGallery] = useState(false);

  // Gerar arte quando config muda
  useEffect(() => {
    generateArt(config);
  }, [config, generateArt]);

  // Carregar galeria do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('artGallery');
    if (saved) {
      try {
        setGallery(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load gallery:', e);
      }
    }
  }, []);

  // Salvar galeria no localStorage
  const saveToGallery = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const data = canvas.toDataURL('image/png');
    const newItem = {
      id: Date.now().toString(),
      data,
      config: { ...config },
    };

    const updated = [...gallery, newItem];
    setGallery(updated);
    localStorage.setItem('artGallery', JSON.stringify(updated));
    toast.success('Obra salva na galeria!');
  };

  const deleteFromGallery = (id: string) => {
    const updated = gallery.filter((item) => item.id !== id);
    setGallery(updated);
    localStorage.setItem('artGallery', JSON.stringify(updated));
    toast.success('Obra removida da galeria');
  };

  const loadFromGallery = (item: (typeof gallery)[0]) => {
    setConfig(item.config);
    setShowGallery(false);
  };

  const handleExport = () => {
    exportArt(`artwork-${Date.now()}.png`);
    toast.success('Imagem exportada com sucesso!');
  };

  const handleCopy = async () => {
    const success = await copyToClipboard();
    if (success) {
      toast.success('Copiado para a área de transferência!');
    } else {
      toast.error('Falha ao copiar');
    }
  };

  const handleGenerateNew = () => {
    setConfig((prev) => ({
      ...prev,
      seed: Date.now(),
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ✨ Advanced Art Studio
              </h1>
              <p className="text-sm text-purple-300/60">Gerador de arte generativa com IA</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowGallery(!showGallery)}
                className="border-purple-500/30 hover:bg-purple-500/10"
              >
                <Save className="w-4 h-4 mr-2" />
                Galeria ({gallery.length})
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Canvas Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-purple-500/20 overflow-hidden shadow-2xl">
              <canvas
                ref={canvasRef}
                width={800}
                height={600}
                className="w-full h-auto bg-gradient-to-br from-slate-900 to-black"
              />
            </div>

            {/* Canvas Controls */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
              <Button
                onClick={handleGenerateNew}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Novo
              </Button>
              <Button
                onClick={handleExport}
                variant="outline"
                className="border-purple-500/30 hover:bg-purple-500/10"
              >
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </Button>
              <Button
                onClick={handleCopy}
                variant="outline"
                className="border-purple-500/30 hover:bg-purple-500/10"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copiar
              </Button>
              <Button
                onClick={saveToGallery}
                variant="outline"
                className="border-purple-500/30 hover:bg-purple-500/10"
              >
                <Save className="w-4 h-4 mr-2" />
                Salvar
              </Button>
            </div>
          </motion.div>

          {/* Controls Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-purple-500/20 p-6 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-purple-300 mb-3">
                  <Settings2 className="w-4 h-4 inline mr-2" />
                  Estilo
                </label>
                <Select value={config.style} onValueChange={(value: any) => setConfig({ ...config, style: value })}>
                  <SelectTrigger className="bg-purple-500/10 border-purple-500/30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-purple-500/30">
                    <SelectItem value="flowfield">Flow Field</SelectItem>
                    <SelectItem value="fractal">Fractal</SelectItem>
                    <SelectItem value="particles">Partículas</SelectItem>
                    <SelectItem value="cellular">Celular</SelectItem>
                    <SelectItem value="perlin">Perlin Noise</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-purple-300 mb-3">Paleta de Cores</label>
                <Select
                  value={config.colorScheme}
                  onValueChange={(value: any) => setConfig({ ...config, colorScheme: value })}
                >
                  <SelectTrigger className="bg-purple-500/10 border-purple-500/30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-purple-500/30">
                    <SelectItem value="vibrant">Vibrante</SelectItem>
                    <SelectItem value="pastel">Pastel</SelectItem>
                    <SelectItem value="monochrome">Monocromático</SelectItem>
                    <SelectItem value="sunset">Pôr do Sol</SelectItem>
                    <SelectItem value="ocean">Oceano</SelectItem>
                    <SelectItem value="forest">Floresta</SelectItem>
                    <SelectItem value="neon">Neon</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-purple-300">Complexidade</label>
                  <span className="text-xs bg-purple-500/20 px-2 py-1 rounded text-purple-300">{config.complexity}</span>
                </div>
                <Slider
                  value={[config.complexity]}
                  onValueChange={(value) => setConfig({ ...config, complexity: value[0] })}
                  min={10}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-purple-300">Escala</label>
                  <span className="text-xs bg-purple-500/20 px-2 py-1 rounded text-purple-300">{config.scale}</span>
                </div>
                <Slider
                  value={[config.scale]}
                  onValueChange={(value) => setConfig({ ...config, scale: value[0] })}
                  min={10}
                  max={200}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-purple-300">Velocidade</label>
                  <span className="text-xs bg-purple-500/20 px-2 py-1 rounded text-purple-300">{config.speed}</span>
                </div>
                <Slider
                  value={[config.speed]}
                  onValueChange={(value) => setConfig({ ...config, speed: value[0] })}
                  min={1}
                  max={20}
                  step={1}
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-semibold text-purple-300">Densidade</label>
                  <span className="text-xs bg-purple-500/20 px-2 py-1 rounded text-purple-300">{config.density}</span>
                </div>
                <Slider
                  value={[config.density]}
                  onValueChange={(value) => setConfig({ ...config, density: value[0] })}
                  min={10}
                  max={100}
                  step={1}
                  className="w-full"
                />
              </div>

              <div className="pt-4 border-t border-purple-500/20">
                <p className="text-xs text-purple-300/60">
                  <strong>Seed:</strong> {config.seed}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Gallery Section */}
        {showGallery && gallery.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold text-purple-300 mb-6">Galeria Salva</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {gallery.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.05 }}
                  className="group relative rounded-lg overflow-hidden border border-purple-500/20 cursor-pointer"
                >
                  <img
                    src={item.data}
                    alt="Gallery item"
                    className="w-full h-40 object-cover"
                    onClick={() => loadFromGallery(item)}
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        loadFromGallery(item);
                      }}
                      className="border-purple-500/30"
                    >
                      Carregar
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteFromGallery(item.id);
                      }}
                      className="border-red-500/30 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

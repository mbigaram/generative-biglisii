import { ImageData } from "@/hooks/useImageProcessor";
import { Button } from "@/components/ui/button";
import { X, Upload } from "lucide-react";

interface ImageUploadPanelProps {
  imageData: ImageData | null;
  isProcessing: boolean;
  onFileSelect: (file: File) => void;
  onClear: () => void;
}

export function ImageUploadPanel({
  imageData,
  isProcessing,
  onFileSelect,
  onClear,
}: ImageUploadPanelProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6 space-y-4">
      <div>
        <label className="text-sm font-semibold text-[#D4A574] mb-3 block">
          Usar Imagem como Base
        </label>
        <p className="text-xs text-[#B8956A] mb-3">
          Carregue uma imagem para usar como base para a arte generativa. Os algoritmos usarão cores, luminância e texturas da imagem.
        </p>
      </div>

      {isProcessing && (
        <div className="text-center py-4">
          <div className="inline-block animate-spin">
            <div className="w-6 h-6 border-2 border-[#D4A574] border-t-transparent rounded-full"></div>
          </div>
          <p className="text-sm text-[#B8956A] mt-2">Processando imagem...</p>
        </div>
      )}

      {!imageData && !isProcessing && (
        <label className="block">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="border-2 border-dashed border-[#D4A574]/30 rounded-lg p-6 cursor-pointer hover:border-[#D4A574]/50 hover:bg-[#D4A574]/5 transition text-center">
            <Upload className="w-8 h-8 text-[#D4A574] mx-auto mb-2" />
            <p className="text-sm font-medium text-[#D4A574]">Clique para selecionar</p>
            <p className="text-xs text-[#B8956A]">ou arraste uma imagem aqui</p>
          </div>
        </label>
      )}

      {imageData && (
        <div className="space-y-3">
          <div className="bg-[#0f0d0a] rounded-lg overflow-hidden border border-[#D4A574]/20">
            <img
              src={imageData.src}
              alt="Preview"
              className="w-full h-auto max-h-48 object-cover"
            />
          </div>

          <div className="text-xs text-[#B8956A] space-y-1">
            <p>
              <span className="text-[#D4A574]">Dimensões:</span> {imageData.width}x{imageData.height}px
            </p>
            <p>
              <span className="text-[#D4A574]">Cores Dominantes:</span>{" "}
              <span className="inline-flex gap-1">
                {imageData.dominantColors.slice(0, 3).map((color, idx) => (
                  <span
                    key={idx}
                    className="w-4 h-4 rounded border border-[#D4A574]/30"
                    style={{
                      backgroundColor: `rgb(${color.r}, ${color.g}, ${color.b})`,
                    }}
                  />
                ))}
              </span>
            </p>
          </div>

          <div className="flex gap-2">
            <label className="flex-1">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <Button
                asChild
                className="w-full bg-[#D4A574]/30 hover:bg-[#D4A574]/40 text-[#D4A574] border border-[#D4A574]/50 cursor-pointer"
              >
                <span>
                  <Upload className="w-4 h-4 mr-2" />
                  Trocar Imagem
                </span>
              </Button>
            </label>
            <Button
              onClick={onClear}
              variant="outline"
              className="border-red-500/30 text-red-400 hover:bg-red-500/10"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <p className="text-xs text-[#5a4a3a] italic">
            ✓ Imagem carregada. Os algoritmos usarão seus dados para gerar arte.
          </p>
        </div>
      )}
    </div>
  );
}

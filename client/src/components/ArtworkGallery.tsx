import { ArtWork } from "@/hooks/useGallery";
import { Button } from "@/components/ui/button";
import { Download, Trash2, X } from "lucide-react";
import { exportAsOBJ, exportAsGLB } from "@/utils/exporters";

interface ArtworkGalleryProps {
  artworks: ArtWork[];
  onDelete: (id: string) => void;
  onExportJSON: (artwork: ArtWork) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function ArtworkGallery({
  artworks,
  onDelete,
  onExportJSON,
  isOpen,
  onClose,
}: ArtworkGalleryProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a1410] border border-[#D4A574]/20 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#D4A574]/20">
          <h2 className="text-2xl font-bold text-[#D4A574]">Minha Galeria</h2>
          <button
            onClick={onClose}
            className="text-[#B8956A] hover:text-[#D4A574] transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 p-6">
          {artworks.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[#B8956A] text-lg">Nenhuma obra salva ainda</p>
              <p className="text-[#5a4a3a] text-sm mt-2">
                Crie uma obra e clique em "Salvar" para adicionar à galeria
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {artworks.map((artwork) => (
                <div
                  key={artwork.id}
                  className="bg-black/40 border border-[#D4A574]/20 rounded-lg overflow-hidden hover:border-[#D4A574]/50 transition group"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video overflow-hidden bg-[#0f0d0a]">
                    <img
                      src={artwork.thumbnail}
                      alt={artwork.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                    />
                  </div>

                  {/* Info */}
                  <div className="p-3 space-y-2">
                    <h3 className="text-sm font-semibold text-[#D4A574] truncate">
                      {artwork.title}
                    </h3>
                    <p className="text-xs text-[#B8956A]">
                      {new Date(artwork.timestamp).toLocaleDateString()}
                    </p>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 pt-2">
                      <div className="flex gap-1 text-xs">
                        <button
                          onClick={() => {
                            const canvas = document.createElement("canvas");
                            const img = new Image();
                            img.onload = () => {
                              canvas.width = img.width;
                              canvas.height = img.height;
                              const ctx = canvas.getContext("2d");
                              if (ctx) {
                                ctx.drawImage(img, 0, 0);
                                exportAsOBJ(canvas, `${artwork.id}.obj`);
                              }
                            };
                            img.src = artwork.fullImage;
                          }}
                          className="flex-1 px-2 py-1 bg-[#B47D44] hover:bg-[#A4692C] text-[#E8D5B7] rounded text-xs transition"
                        >
                          OBJ
                        </button>
                        <button
                          onClick={() => {
                            const canvas = document.createElement("canvas");
                            const img = new Image();
                            img.onload = () => {
                              canvas.width = img.width;
                              canvas.height = img.height;
                              const ctx = canvas.getContext("2d");
                              if (ctx) {
                                ctx.drawImage(img, 0, 0);
                                exportAsGLB(canvas, `${artwork.id}.glb`);
                              }
                            };
                            img.src = artwork.fullImage;
                          }}
                          className="flex-1 px-2 py-1 bg-[#A4692C] hover:bg-[#945514] text-[#E8D5B7] rounded text-xs transition"
                        >
                          GLB
                        </button>
                      </div>

                      <div className="flex gap-1">
                        <button
                          onClick={() => onExportJSON(artwork)}
                          className="flex-1 px-2 py-1 bg-[#D4A574]/20 hover:bg-[#D4A574]/30 text-[#D4A574] rounded text-xs transition flex items-center justify-center gap-1"
                        >
                          <Download className="w-3 h-3" />
                          JSON
                        </button>
                        <button
                          onClick={() => onDelete(artwork.id)}
                          className="px-2 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded text-xs transition"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {artworks.length > 0 && (
          <div className="border-t border-[#D4A574]/20 p-4 flex justify-end gap-2">
            <Button
              variant="outline"
              className="border-[#D4A574]/30 text-[#D4A574] hover:bg-[#D4A574]/10"
              onClick={onClose}
            >
              Fechar
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { Link } from 'wouter';
import CodeBlock from '@/components/CodeBlock';

export default function DocsReference() {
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
                <a className="text-sm text-[#B8956A] hover:text-[#D4A574] transition-colors">Código</a>
              </Link>
              <Link href="/docs/reference">
                <a className="text-sm text-[#D4A574] font-semibold">Referência</a>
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
          <h1 className="text-4xl font-bold text-[#D4A574] mb-4">Referência Rápida</h1>
          <p className="text-[#B8956A] mb-12">
            Consulte rapidamente comandos, cores, estrutura de pastas e outros recursos úteis.
          </p>

          {/* Commands Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-[#D4A574] mb-6">📝 Comandos Essenciais</h2>
            <div className="space-y-4">
              <CodeBlock
                code={`pnpm dev              # Iniciar servidor de desenvolvimento
pnpm build            # Build para produção
pnpm format           # Formatar código
pnpm check            # Verificar tipos TypeScript`}
                language="bash"
                title="Desenvolvimento"
              />
              <CodeBlock
                code={`git add .             # Adicionar todos os arquivos
git commit -m "msg"   # Criar commit com mensagem
git push              # Enviar para GitHub
git status            # Ver status do repositório`}
                language="bash"
                title="Git"
              />
            </div>
          </motion.div>

          {/* Colors Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-[#D4A574] mb-6">🎨 Paleta de Cores</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6">
                <h3 className="text-lg font-semibold text-[#E8D5B7] mb-4">Cores Primárias</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-[#D4A574]" />
                    <div>
                      <p className="font-semibold text-[#E8D5B7]">Amarelo Queimado</p>
                      <p className="text-sm text-[#B8956A]">#D4A574</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-[#C4915C]" />
                    <div>
                      <p className="font-semibold text-[#E8D5B7]">Marrom Médio</p>
                      <p className="text-sm text-[#B8956A]">#C4915C</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-[#0f0d0a]" />
                    <div>
                      <p className="font-semibold text-[#E8D5B7]">Preto Fosco</p>
                      <p className="text-sm text-[#B8956A]">#0f0d0a</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6">
                <h3 className="text-lg font-semibold text-[#E8D5B7] mb-4">Cores Secundárias</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-[#1a1410]" />
                    <div>
                      <p className="font-semibold text-[#E8D5B7]">Marrom Escuro</p>
                      <p className="text-sm text-[#B8956A]">#1a1410</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-[#E8D5B7]" />
                    <div>
                      <p className="font-semibold text-[#E8D5B7]">Bege Claro</p>
                      <p className="text-sm text-[#B8956A]">#E8D5B7</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded bg-[#B8956A]" />
                    <div>
                      <p className="font-semibold text-[#E8D5B7]">Bege Médio</p>
                      <p className="text-sm text-[#B8956A]">#B8956A</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Algorithms Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-[#D4A574] mb-6">🎯 8 Algoritmos</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { name: 'Flow Field', desc: 'Campos de fluxo com ruído Perlin' },
                { name: 'Fractal', desc: 'Conjunto de Mandelbrot' },
                { name: 'Partículas', desc: 'Sistema de partículas com física' },
                { name: 'Celular', desc: 'Autômato Celular (Jogo da Vida)' },
                { name: 'Perlin Noise', desc: 'Ruído Perlin simples' },
                { name: 'Perlin Avançado', desc: 'Ruído Perlin com animação' },
                { name: 'Menger Sponge', desc: 'Fractal 3D' },
                { name: 'Wave Plane', desc: 'Ondas fluidas animadas' },
              ].map((algo, i) => (
                <div key={i} className="bg-black/40 backdrop-blur-md rounded-lg border border-[#D4A574]/20 p-4">
                  <p className="font-semibold text-[#D4A574]">{algo.name}</p>
                  <p className="text-sm text-[#B8956A]">{algo.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Palettes Section */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-[#D4A574] mb-6">🌈 8 Paletas de Cores</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { name: 'Vibrante', colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'] },
                { name: 'Pastel', colors: ['#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9'] },
                { name: 'Monocromático', colors: ['#2C3E50', '#34495E', '#7F8C8D', '#95A5A6'] },
                { name: 'Pôr do Sol', colors: ['#FF6B9D', '#C44569', '#FFA07A', '#F67280'] },
                { name: 'Oceano', colors: ['#0A2463', '#3E92CC', '#1E3A8A', '#2563EB'] },
                { name: 'Floresta', colors: ['#2D6A4F', '#40916C', '#52B788', '#74C69D'] },
                { name: 'Neon', colors: ['#FF006E', '#FB5607', '#FFBE0B', '#8338EC'] },
                { name: 'Amarelo Queimado', colors: ['#D4A574', '#C4915C', '#B47D44', '#A4692C'] },
              ].map((palette, i) => (
                <div key={i} className="bg-black/40 backdrop-blur-md rounded-lg border border-[#D4A574]/20 p-4">
                  <p className="font-semibold text-[#D4A574] mb-3">{palette.name}</p>
                  <div className="flex gap-2">
                    {palette.colors.map((color, j) => (
                      <div
                        key={j}
                        className="flex-1 h-8 rounded border border-[#D4A574]/20"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* File Structure */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-[#D4A574] mb-6">📁 Estrutura de Pastas</h2>
            <CodeBlock
              code={`generative-biglis/
├── client/
│   ├── public/              # Assets estáticos
│   └── src/
│       ├── components/      # Componentes reutilizáveis
│       ├── contexts/        # React Contexts
│       ├── hooks/
│       │   └── useArtGenerator.ts    ⭐ Algoritmos
│       ├── pages/
│       │   ├── ArtStudio.tsx         ⭐ Interface
│       │   ├── DocsHome.tsx
│       │   ├── DocsGuide.tsx
│       │   ├── DocsCode.tsx
│       │   └── DocsReference.tsx
│       ├── lib/             # Utilitários
│       ├── App.tsx          # Componente raiz
│       ├── main.tsx         # Entry point
│       └── index.css        # Estilos globais
├── server/                  # Backend (placeholder)
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── .gitignore`}
              language="text"
              title="Estrutura do Projeto"
            />
          </motion.div>

          {/* Configuration */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold text-[#D4A574] mb-6">⚙️ Configuração</h2>
            <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6">
              <h3 className="text-lg font-semibold text-[#E8D5B7] mb-4">ArtConfig Interface</h3>
              <CodeBlock
                code={`interface ArtConfig {
  style: 'flowfield' | 'fractal' | 'particles' | 'cellular' | 'perlin' | 'perlinAdvanced' | 'mengerSponge' | 'wavePlane';
  complexity: number;      // 10-100
  scale: number;           // 10-200
  colorScheme: 'vibrant' | 'pastel' | 'monochrome' | 'sunset' | 'ocean' | 'forest' | 'neon' | 'burnt';
  seed: number;            // Para reproduzir a mesma arte
  speed: number;           // 1-20
  density: number;         // 10-100
  animate: boolean;        // Se está animando
  uploadedImage?: string;  // Imagem do usuário (base64)
}`}
                language="typescript"
              />
            </div>
          </motion.div>

          {/* Tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="p-8 bg-gradient-to-r from-[#D4A574]/10 to-[#C4915C]/10 rounded-xl border border-[#D4A574]/20"
          >
            <h2 className="text-2xl font-bold text-[#D4A574] mb-4">💡 Dicas Úteis</h2>
            <ul className="space-y-3 text-[#B8956A]">
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span>Use <code className="bg-black/40 px-2 py-1 rounded text-[#C4915C]">git status</code> para ver mudanças</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span>Sempre faça <code className="bg-black/40 px-2 py-1 rounded text-[#C4915C]">git pull</code> antes de começar</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span>Escreva mensagens de commit descritivas</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span>Teste localmente antes de fazer push</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span>Use <code className="bg-black/40 px-2 py-1 rounded text-[#C4915C]">pnpm format</code> para formatar código</span>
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

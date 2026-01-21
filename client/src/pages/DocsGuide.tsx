import { motion } from 'framer-motion';
import { ChevronDown, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import CodeBlock from '@/components/CodeBlock';
import { useState } from 'react';

export default function DocsGuide() {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    step1: true,
    step2: false,
    step3: false,
    step4: false,
    step5: false,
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
                <a className="text-sm text-[#D4A574] font-semibold">Guia</a>
              </Link>
              <Link href="/docs/code">
                <a className="text-sm text-[#B8956A] hover:text-[#D4A574] transition-colors">Código</a>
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
          <h1 className="text-4xl font-bold text-[#D4A574] mb-4">Guia Passo a Passo</h1>
          <p className="text-[#B8956A] mb-12">
            Aprenda como criar o Generative Biglis desde o início, desde configurar o repositório no GitHub até executar localmente.
          </p>

          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 mb-6 overflow-hidden"
          >
            <button
              onClick={() => toggleSection('step1')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#D4A574]/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A574] to-[#C4915C] flex items-center justify-center text-[#0f0d0a] font-bold">
                  1
                </div>
                <div className="text-left">
                  <h2 className="text-lg font-semibold text-[#E8D5B7]">Criar Repositório no GitHub</h2>
                  <p className="text-sm text-[#B8956A]">Configure seu repositório remoto</p>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A574] transition-transform ${
                  expandedSections.step1 ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSections.step1 && (
              <div className="px-6 pb-6 border-t border-[#D4A574]/20 pt-6">
                <div className="space-y-4 text-[#B8956A]">
                  <p>1. Acesse <strong>https://github.com/new</strong></p>
                  <p>2. Preencha os campos:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li><strong>Repository name:</strong> generative-biglis</li>
                    <li><strong>Description:</strong> Gerador de arte generativa avançado com 8 algoritmos</li>
                    <li><strong>Visibility:</strong> Public</li>
                    <li><strong>Initialize:</strong> ❌ Não marque nada</li>
                  </ul>
                  <p>3. Clique em <strong>Create repository</strong></p>
                  <p>4. Copie a URL (algo como: https://github.com/seu-usuario/generative-biglis.git)</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 mb-6 overflow-hidden"
          >
            <button
              onClick={() => toggleSection('step2')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#D4A574]/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A574] to-[#C4915C] flex items-center justify-center text-[#0f0d0a] font-bold">
                  2
                </div>
                <div className="text-left">
                  <h2 className="text-lg font-semibold text-[#E8D5B7]">Configurar Git Localmente</h2>
                  <p className="text-sm text-[#B8956A]">Configure seu nome e email</p>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A574] transition-transform ${
                  expandedSections.step2 ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSections.step2 && (
              <div className="px-6 pb-6 border-t border-[#D4A574]/20 pt-6">
                <CodeBlock
                  code={`# Configure seu nome e email
git config --global user.name "Seu Nome Completo"
git config --global user.email "seu@email.com"

# Verifique a configuração
git config --global --list`}
                  language="bash"
                  title="Terminal"
                />
              </div>
            )}
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 mb-6 overflow-hidden"
          >
            <button
              onClick={() => toggleSection('step3')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#D4A574]/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A574] to-[#C4915C] flex items-center justify-center text-[#0f0d0a] font-bold">
                  3
                </div>
                <div className="text-left">
                  <h2 className="text-lg font-semibold text-[#E8D5B7]">Clonar o Repositório</h2>
                  <p className="text-sm text-[#B8956A]">Baixe o projeto para sua máquina</p>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A574] transition-transform ${
                  expandedSections.step3 ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSections.step3 && (
              <div className="px-6 pb-6 border-t border-[#D4A574]/20 pt-6">
                <CodeBlock
                  code={`# Escolha uma pasta (ex: Projetos)
cd ~/Projetos

# Clone o repositório
git clone https://github.com/seu-usuario/generative-biglis.git
cd generative-biglis

# Verifique se está no diretório correto
pwd
ls -la`}
                  language="bash"
                  title="Terminal"
                />
              </div>
            )}
          </motion.div>

          {/* Step 4 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 mb-6 overflow-hidden"
          >
            <button
              onClick={() => toggleSection('step4')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#D4A574]/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A574] to-[#C4915C] flex items-center justify-center text-[#0f0d0a] font-bold">
                  4
                </div>
                <div className="text-left">
                  <h2 className="text-lg font-semibold text-[#E8D5B7]">Instalar Dependências</h2>
                  <p className="text-sm text-[#B8956A]">Instale todas as bibliotecas necessárias</p>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A574] transition-transform ${
                  expandedSections.step4 ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSections.step4 && (
              <div className="px-6 pb-6 border-t border-[#D4A574]/20 pt-6">
                <CodeBlock
                  code={`# Instale todas as dependências
pnpm install

# Isso vai levar 2-5 minutos...
# Você verá uma mensagem de sucesso quando terminar`}
                  language="bash"
                  title="Terminal"
                />
              </div>
            )}
          </motion.div>

          {/* Step 5 */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 mb-6 overflow-hidden"
          >
            <button
              onClick={() => toggleSection('step5')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#D4A574]/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A574] to-[#C4915C] flex items-center justify-center text-[#0f0d0a] font-bold">
                  5
                </div>
                <div className="text-left">
                  <h2 className="text-lg font-semibold text-[#E8D5B7]">Executar o Servidor</h2>
                  <p className="text-sm text-[#B8956A]">Inicie o servidor de desenvolvimento</p>
                </div>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-[#D4A574] transition-transform ${
                  expandedSections.step5 ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedSections.step5 && (
              <div className="px-6 pb-6 border-t border-[#D4A574]/20 pt-6">
                <CodeBlock
                  code={`# Inicie o servidor de desenvolvimento
pnpm dev

# Você verá:
# ➜  Local:   http://localhost:5173/
# ➜  Network: http://192.168.1.x:5173/

# Abra http://localhost:5173/ no navegador!`}
                  language="bash"
                  title="Terminal"
                />
                <div className="mt-4 p-4 bg-[#D4A574]/10 rounded-lg border border-[#D4A574]/20">
                  <p className="text-[#D4A574] font-semibold mb-2">✅ Pronto!</p>
                  <p className="text-[#B8956A]">
                    Você deve ver o Generative Biglis rodando no navegador com o canvas, controles e todos os algoritmos funcionando!
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-12 p-8 bg-gradient-to-r from-[#D4A574]/10 to-[#C4915C]/10 rounded-xl border border-[#D4A574]/20"
          >
            <h2 className="text-2xl font-bold text-[#D4A574] mb-4">Próximos Passos</h2>
            <ul className="space-y-3 text-[#B8956A]">
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span>Explore os 8 algoritmos diferentes mudando o dropdown "Estilo"</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span>Teste as 8 paletas de cores diferentes</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span>Leia o código em <Link href="/docs/code"><a className="text-[#D4A574] hover:underline">Código</a></Link> para entender como funciona</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#D4A574]">→</span>
                <span>Faça mudanças e veja as alterações em tempo real</span>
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

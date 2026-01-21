import { motion } from 'framer-motion';
import { ArrowRight, Code2, Palette, Zap, BookOpen, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

export default function DocsHome() {
  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: '8 Algoritmos Avançados',
      description: 'Flow Field, Fractal, Partículas, Celular, Perlin Noise, Perlin Avançado, Menger Sponge e Wave Plane',
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Paleta Amarelo Queimado',
      description: 'Design elegante com cores sofisticadas e tema escuro profissional',
    },
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'Código Completo',
      description: 'Documentação detalhada com explicações linha por linha de cada função',
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Guia Passo a Passo',
      description: 'Instruções desde criar repositório no GitHub até fazer deploy',
    },
  ];

  const steps = [
    { number: '1', title: 'Criar Repositório', desc: 'No GitHub' },
    { number: '2', title: 'Clonar Projeto', desc: 'Localmente' },
    { number: '3', title: 'Instalar Dependências', desc: 'Com pnpm' },
    { number: '4', title: 'Executar', desc: 'pnpm dev' },
  ];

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
                <a className="text-sm text-[#B8956A] hover:text-[#D4A574] transition-colors">Referência</a>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#D4A574] via-[#C4915C] to-[#B47D44] bg-clip-text text-transparent">
              Generative Biglis
            </span>
          </h1>
          <p className="text-xl text-[#B8956A] mb-8 leading-relaxed">
            Um gerador de arte generativa avançado com 8 algoritmos sofisticados, animação em tempo real e documentação completa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/docs/guide">
              <a>
                <Button className="bg-gradient-to-r from-[#D4A574] to-[#C4915C] hover:from-[#C4915C] hover:to-[#B47D44] text-[#0f0d0a] font-semibold">
                  Começar Agora
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </Link>
            <Link href="/">
              <a>
                <Button variant="outline" className="border-[#D4A574]/30 hover:bg-[#D4A574]/10">
                  <Code2 className="w-4 h-4 mr-2" />
                  Ir para Gerador
                </Button>
              </a>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6 hover:border-[#D4A574]/40 transition-all"
            >
              <div className="text-[#D4A574] mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-[#E8D5B7] mb-2">{feature.title}</h3>
              <p className="text-[#B8956A]">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Quick Start */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-[#D4A574] mb-12 text-center">Comece em 4 Passos</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="bg-black/40 backdrop-blur-md rounded-xl border border-[#D4A574]/20 p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4A574] to-[#C4915C] flex items-center justify-center mx-auto mb-4 text-[#0f0d0a] font-bold text-lg">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-[#E8D5B7] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#B8956A]">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-[#D4A574] to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-[#D4A574]/10 to-[#C4915C]/10 rounded-2xl border border-[#D4A574]/20 p-12 text-center"
        >
          <h2 className="text-3xl font-bold text-[#D4A574] mb-4">Pronto para Criar Arte Generativa?</h2>
          <p className="text-[#B8956A] mb-8 max-w-2xl mx-auto">
            Siga nosso guia completo e aprenda a construir um gerador de arte profissional com React, Canvas e algoritmos avançados.
          </p>
          <Link href="/docs/guide">
            <a>
              <Button className="bg-gradient-to-r from-[#D4A574] to-[#C4915C] hover:from-[#C4915C] hover:to-[#B47D44] text-[#0f0d0a] font-semibold">
                Ver Guia Completo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#D4A574]/20 bg-black/40 backdrop-blur-md mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-[#B8956A] text-sm">
              © 2024 Generative Biglis. Todos os direitos reservados.
            </div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="/docs">
                <a className="text-[#B8956A] hover:text-[#D4A574] transition-colors text-sm">Documentação</a>
              </Link>
              <Link href="/">
                <a className="text-[#B8956A] hover:text-[#D4A574] transition-colors text-sm">Gerador</a>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

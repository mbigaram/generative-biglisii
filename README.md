# ✨ Advanced Art Studio

Um **gerador de arte generativa avançado** construído com React, TypeScript e Tailwind CSS. Crie obras de arte únicas usando algoritmos sofisticados de geração procedural.

![Advanced Art Studio](https://img.shields.io/badge/React-19-blue?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-blue?logo=tailwindcss) ![License](https://img.shields.io/badge/License-MIT-green)

---

## 🎨 Características

### 5 Algoritmos Avançados de Geração

- **Flow Field** - Campos de fluxo com ruído Perlin para padrões orgânicos fluidos
- **Fractal** - Conjunto de Mandelbrot com zoom interativo
- **Partículas** - Sistema de partículas com física e conexões dinâmicas
- **Autômato Celular** - Implementação do Jogo da Vida de Conway
- **Perlin Noise** - Ruído Perlin com gradientes suaves

### 7 Paletas de Cores Profissionais

Vibrant, Pastel, Monocromático, Pôr do Sol, Oceano, Floresta, Neon

### Interface Moderna

- **Dark Mode** com gradientes e efeitos glassmorphism
- **Controles Intuitivos** com sliders e selects
- **Galeria Local** para salvar suas criações favoritas
- **Exportação em PNG** de alta qualidade
- **Cópia para Clipboard** com um clique

### Tecnologia

- ⚡ **React 19** com Hooks
- 🎯 **TypeScript** para segurança de tipos
- 🎨 **Tailwind CSS 4** para styling
- ✨ **Framer Motion** para animações fluidas
- 🎭 **shadcn/ui** para componentes profissionais
- 🔧 **Vite** para build rápido

---

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+
- pnpm 10+
- Git 2.30+

### Instalação

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/advanced-art-generator.git
cd advanced-art-generator

# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

---

## 📖 Documentação

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Guia completo de configuração e desenvolvimento
- **[VSCODE_GUIDE.md](./VSCODE_GUIDE.md)** - Dicas e atalhos do VS Code
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Como contribuir com o projeto

---

## 📁 Estrutura do Projeto

```
advanced-art-generator/
├── client/
│   ├── public/              # Arquivos estáticos
│   └── src/
│       ├── components/      # Componentes reutilizáveis
│       ├── contexts/        # React Contexts
│       ├── hooks/
│       │   └── useArtGenerator.ts    # Hook principal
│       ├── pages/
│       │   └── ArtStudio.tsx         # Página principal
│       ├── lib/             # Utilitários
│       ├── App.tsx
│       ├── main.tsx
│       └── index.css        # Estilos globais
├── server/                  # Backend (placeholder)
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🎮 Como Usar

### Gerar Arte

1. **Escolha um Estilo** - Selecione entre Flow Field, Fractal, Partículas, etc.
2. **Escolha uma Paleta** - Selecione cores que combinam com seu estilo
3. **Ajuste Parâmetros** - Use os sliders para complexidade, escala, velocidade e densidade
4. **Gere Novas Obras** - Clique em "Novo" para criar variações

### Salvar e Compartilhar

- **Salvar na Galeria** - Clique em "Salvar" para armazenar no navegador
- **Exportar PNG** - Baixe a imagem em alta qualidade
- **Copiar** - Copie para a área de transferência

---

## 🛠️ Desenvolvimento

### Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev          # Iniciar servidor dev com hot reload

# Build
pnpm build        # Build para produção
pnpm preview      # Preview do build

# Qualidade
pnpm check        # Verificar tipos TypeScript
pnpm format       # Formatar código com Prettier
```

### Adicionar Novo Algoritmo

1. Abra `client/src/hooks/useArtGenerator.ts`
2. Crie uma função geradora
3. Adicione ao switch case em `generateArt()`
4. Atualize o tipo `ArtConfig`
5. Adicione opção no select em `ArtStudio.tsx`

Veja [SETUP_GUIDE.md](./SETUP_GUIDE.md) para detalhes completos.

---

## 🌐 Deploy

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### GitHub Pages

```bash
pnpm add -D gh-pages
# Adicione script "deploy" em package.json
pnpm deploy
```

Veja [SETUP_GUIDE.md](./SETUP_GUIDE.md) para instruções detalhadas.

---

## 📚 Recursos Técnicos

### Algoritmos Implementados

| Algoritmo | Descrição | Complexidade |
|-----------|-----------|--------------|
| Flow Field | Campo de fluxo com Perlin Noise | O(n²) |
| Fractal | Conjunto de Mandelbrot | O(n² × iterações) |
| Partículas | Sistema N-body com conexões | O(n²) |
| Celular | Autômato Celular (Conway) | O(n² × gerações) |
| Perlin | Ruído Perlin com gradientes | O(n²) |

### Paletas de Cores

Cada paleta contém 8 cores cuidadosamente selecionadas para harmonia visual.

### Performance

- Canvas otimizado com requestAnimationFrame
- Geração com seed para reproduzibilidade
- Galeria armazenada em localStorage
- Sem dependências pesadas

---

## 🐛 Troubleshooting

### Canvas não renderiza

Verifique se o canvas tem dimensões válidas em `ArtStudio.tsx`.

### Cores não aparecem

Confirme que o tema está correto em `App.tsx` e as variáveis CSS em `index.css`.

### Porta 5173 em uso

```bash
pnpm dev -- --port 3000
```

Veja [SETUP_GUIDE.md](./SETUP_GUIDE.md) para mais soluções.

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Fork o repositório
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

Veja [CONTRIBUTING.md](./CONTRIBUTING.md) para detalhes.

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja [LICENSE](./LICENSE) para detalhes.

---

## 🙏 Agradecimentos

- [React](https://react.dev) - Library
- [TypeScript](https://www.typescriptlang.org) - Type safety
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Framer Motion](https://www.framer.com/motion) - Animations
- [shadcn/ui](https://ui.shadcn.com) - Components
- [Vite](https://vitejs.dev) - Build tool

---

## 📞 Suporte

- 📖 **Documentação**: Veja [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- 🐛 **Issues**: https://github.com/seu-usuario/advanced-art-generator/issues
- 💬 **Discussions**: https://github.com/seu-usuario/advanced-art-generator/discussions

---

## 🎯 Roadmap

- [ ] Exportar em SVG
- [ ] Sistema de animação em tempo real
- [ ] Compartilhamento social (Twitter, Pinterest)
- [ ] Editor de paletas customizadas
- [ ] Histórico de ações (undo/redo)
- [ ] Modo colaborativo
- [ ] Mobile app

---

**Desenvolvido com ❤️ usando React, TypeScript e Tailwind CSS**

⭐ Se gostou, deixe uma estrela no GitHub!

# 🚀 Guia Completo: Advanced Art Studio - Do Zero ao GitHub

Um guia passo a passo para configurar, desenvolver e publicar o **Advanced Generative Art Studio** no GitHub usando VS Code.

---

## 📋 Índice

1. [Pré-requisitos](#pré-requisitos)
2. [Configuração Inicial do Ambiente](#configuração-inicial-do-ambiente)
3. [Clonar e Executar o Projeto](#clonar-e-executar-o-projeto)
4. [Estrutura do Projeto](#estrutura-do-projeto)
5. [Desenvolvendo Novas Features](#desenvolvendo-novas-features)
6. [Publicar no GitHub](#publicar-no-github)
7. [Deploy e Hospedagem](#deploy-e-hospedagem)
8. [Troubleshooting](#troubleshooting)

---

## 🔧 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

| Ferramenta | Versão | Download |
|-----------|--------|----------|
| **Node.js** | 18+ | https://nodejs.org |
| **pnpm** | 10+ | https://pnpm.io |
| **Git** | 2.30+ | https://git-scm.com |
| **VS Code** | Latest | https://code.visualstudio.com |

### Verificar Instalação

Abra o terminal (PowerShell no Windows, Terminal no macOS/Linux) e execute:

```bash
node --version
pnpm --version
git --version
```

Se todos retornarem versões, você está pronto!

---

## 🛠️ Configuração Inicial do Ambiente

### Passo 1: Instalar Extensões do VS Code

Abra o VS Code e instale as seguintes extensões (clique no ícone de extensões no menu lateral):

1. **ES7+ React/Redux/React-Native snippets** - dsznajder.es7-react-js-snippets
2. **Tailwind CSS IntelliSense** - bradlc.vscode-tailwindcss
3. **TypeScript Vue Plugin** - Vue.volar
4. **Prettier - Code formatter** - esbenp.prettier-vscode
5. **GitLens** - eamodio.gitlens
6. **Thunder Client** (opcional, para testar APIs)

### Passo 2: Configurar Git Globalmente

Configure seu nome e email no Git (necessário para commits):

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@example.com"
```

### Passo 3: Criar Pasta do Projeto

Escolha um local no seu computador e crie uma pasta para o projeto:

```bash
# Windows
mkdir C:\Users\SeuUsuario\Projetos\advanced-art-generator
cd C:\Users\SeuUsuario\Projetos\advanced-art-generator

# macOS/Linux
mkdir ~/Projetos/advanced-art-generator
cd ~/Projetos/advanced-art-generator
```

---

## 📥 Clonar e Executar o Projeto

### Opção 1: Clonar do GitHub (Se já existe repositório)

```bash
git clone https://github.com/seu-usuario/advanced-art-generator.git
cd advanced-art-generator
```

### Opção 2: Iniciar do Zero

Se você não tem o repositório ainda, siga os passos em [Publicar no GitHub](#publicar-no-github) primeiro.

### Instalar Dependências

```bash
pnpm install
```

Este comando lerá o arquivo `package.json` e instalará todas as dependências necessárias na pasta `node_modules/`.

### Iniciar o Servidor de Desenvolvimento

```bash
pnpm dev
```

Você verá algo como:

```
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.1.x:5173/
```

Abra seu navegador em `http://localhost:5173/` e você verá a aplicação rodando! 🎉

---

## 📁 Estrutura do Projeto

```
advanced-art-generator/
├── client/                      # Frontend React
│   ├── public/                  # Arquivos estáticos (imagens, ícones)
│   │   └── images/
│   ├── src/
│   │   ├── components/          # Componentes reutilizáveis
│   │   │   └── ui/              # Componentes shadcn/ui
│   │   ├── contexts/            # React Contexts (tema, autenticação)
│   │   ├── hooks/
│   │   │   └── useArtGenerator.ts  # Hook principal para gerar arte
│   │   ├── pages/               # Páginas (rotas)
│   │   │   ├── ArtStudio.tsx    # Página principal
│   │   │   └── NotFound.tsx
│   │   ├── lib/                 # Funções utilitárias
│   │   ├── App.tsx              # Componente raiz
│   │   ├── main.tsx             # Entry point
│   │   └── index.css            # Estilos globais + Tailwind
│   └── index.html               # HTML template
├── server/                      # Backend (placeholder para web-static)
├── shared/                      # Código compartilhado
├── package.json                 # Dependências e scripts
├── tsconfig.json                # Configuração TypeScript
├── vite.config.ts               # Configuração Vite
├── tailwind.config.ts           # Configuração Tailwind CSS
├── postcss.config.js            # Configuração PostCSS
└── .gitignore                   # Arquivos ignorados pelo Git
```

### Arquivos Principais Explicados

**`client/src/hooks/useArtGenerator.ts`** - Hook customizado que contém todos os algoritmos de geração de arte:
- Flow Field (campo de fluxo)
- Fractal (Mandelbrot)
- Partículas
- Autômato Celular
- Ruído Perlin

**`client/src/pages/ArtStudio.tsx`** - Página principal com:
- Canvas para renderizar arte
- Painel de controles (sliders, selects)
- Sistema de galeria local (localStorage)
- Botões de exportação e cópia

**`client/src/App.tsx`** - Configuração de rotas e tema

**`client/src/index.css`** - Definição de cores, tipografia e temas (dark/light)

---

## 💻 Desenvolvendo Novas Features

### Adicionar um Novo Algoritmo de Geração

1. Abra `client/src/hooks/useArtGenerator.ts`
2. Adicione uma nova função geradora (exemplo: `generateMeuAlgoritmo`):

```typescript
const generateMeuAlgoritmo = useCallback(
  (ctx: CanvasRenderingContext2D, width: number, height: number, config: ArtConfig) => {
    const random = seededRandom(config.seed);
    const colors = colorPalettes[config.colorScheme];

    // Seu algoritmo aqui
    ctx.fillStyle = colors[0];
    ctx.fillRect(0, 0, width, height);
  },
  [seededRandom, colorPalettes]
);
```

3. Adicione no switch case da função `generateArt`:

```typescript
case 'meuAlgoritmo':
  generateMeuAlgoritmo(ctx, width, height, config);
  break;
```

4. Atualize o tipo `ArtConfig`:

```typescript
export interface ArtConfig {
  style: 'flowfield' | 'fractal' | 'particles' | 'cellular' | 'perlin' | 'meuAlgoritmo';
  // ... resto das propriedades
}
```

5. Adicione a opção no select em `ArtStudio.tsx`:

```typescript
<SelectItem value="meuAlgoritmo">Meu Algoritmo</SelectItem>
```

### Adicionar uma Nova Paleta de Cores

1. Abra `client/src/hooks/useArtGenerator.ts`
2. Adicione no objeto `colorPalettes`:

```typescript
minhasPaleta: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'],
```

3. Adicione a opção no select em `ArtStudio.tsx`:

```typescript
<SelectItem value="minhaPaleta">Minha Paleta</SelectItem>
```

### Modificar Estilos

Os estilos estão em `client/src/index.css` (variáveis CSS) e componentes usam Tailwind CSS.

Para mudar cores do tema:

1. Abra `client/src/index.css`
2. Procure por `:root` e `.dark`
3. Modifique as variáveis CSS:

```css
:root {
  --primary: oklch(0.623 0.214 259.815); /* Cor primária */
  --background: oklch(1 0 0);             /* Fundo claro */
  --foreground: oklch(0.235 0.015 65);    /* Texto escuro */
}

.dark {
  --background: oklch(0.141 0.005 285.823); /* Fundo escuro */
  --foreground: oklch(0.85 0.005 65);       /* Texto claro */
}
```

---

## 📤 Publicar no GitHub

### Passo 1: Criar Repositório no GitHub

1. Acesse https://github.com/new
2. Preencha:
   - **Repository name**: `advanced-art-generator`
   - **Description**: `Advanced Generative Art Studio - Flow Fields, Fractals & More`
   - **Public** (para que outros vejam)
3. Clique em **Create repository**

### Passo 2: Conectar Repositório Local ao GitHub

Na pasta do projeto, execute:

```bash
# Inicializar Git (se ainda não foi feito)
git init

# Adicionar arquivo remoto
git remote add origin https://github.com/seu-usuario/advanced-art-generator.git

# Renomear branch para main (padrão moderno)
git branch -M main

# Adicionar todos os arquivos
git add .

# Criar primeiro commit
git commit -m "Initial commit: Advanced Art Studio with Flow Fields, Fractals, and Particles"

# Enviar para GitHub
git push -u origin main
```

### Passo 3: Verificar no GitHub

Acesse https://github.com/seu-usuario/advanced-art-generator e veja seu código online! 🎉

---

## 🔄 Fluxo de Trabalho Diário

### Fazer Mudanças

1. Abra o projeto no VS Code: `code .`
2. Faça suas alterações nos arquivos
3. Salve com `Ctrl+S` (ou `Cmd+S` no Mac)
4. O servidor de desenvolvimento recarrega automaticamente

### Confirmar Mudanças (Commit)

```bash
# Ver quais arquivos mudaram
git status

# Adicionar arquivos para commit
git add .

# Criar commit com mensagem descritiva
git commit -m "Add new algorithm: Wave Simulation"

# Enviar para GitHub
git push
```

### Mensagens de Commit Boas

- ✅ `Add Flow Field algorithm with perlin noise`
- ✅ `Fix color palette loading bug`
- ✅ `Update UI with new controls`
- ❌ `fix stuff`
- ❌ `changes`

---

## 🌐 Deploy e Hospedagem

### Opção 1: Vercel (Recomendado - Grátis)

1. Acesse https://vercel.com/new
2. Clique em **Import Git Repository**
3. Selecione seu repositório `advanced-art-generator`
4. Clique em **Deploy**
5. Seu site estará em `https://advanced-art-generator.vercel.app`

### Opção 2: Netlify (Grátis)

1. Acesse https://app.netlify.com
2. Clique em **Add new site** → **Import an existing project**
3. Conecte seu GitHub
4. Selecione o repositório
5. Build command: `pnpm build`
6. Publish directory: `dist`
7. Clique em **Deploy**

### Opção 3: GitHub Pages (Grátis)

1. Abra `package.json`
2. Adicione: `"homepage": "https://seu-usuario.github.io/advanced-art-generator"`
3. Instale o gh-pages: `pnpm add -D gh-pages`
4. Adicione scripts em `package.json`:

```json
"scripts": {
  "deploy": "pnpm build && gh-pages -d dist"
}
```

5. Execute: `pnpm deploy`

---

## 🐛 Troubleshooting

### Problema: "pnpm: command not found"

**Solução**: Instale pnpm globalmente

```bash
npm install -g pnpm
```

### Problema: Porta 5173 já está em uso

**Solução**: Use outra porta

```bash
pnpm dev -- --port 3000
```

### Problema: Canvas não renderiza

**Solução**: Verifique se o canvas tem dimensões válidas em `ArtStudio.tsx`:

```typescript
<canvas
  ref={canvasRef}
  width={800}
  height={600}
  className="w-full h-auto"
/>
```

### Problema: Cores não aparecem corretamente

**Solução**: Verifique o tema em `App.tsx`:

```typescript
<ThemeProvider defaultTheme="dark">
```

E confirme que `index.css` tem as variáveis CSS corretas.

### Problema: Git não encontra o repositório remoto

**Solução**: Verifique a URL remota

```bash
git remote -v
```

Se estiver errada, corrija:

```bash
git remote set-url origin https://github.com/seu-usuario/advanced-art-generator.git
```

---

## 📚 Recursos Adicionais

- **React Docs**: https://react.dev
- **TypeScript Handbook**: https://www.typescriptlang.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion
- **shadcn/ui**: https://ui.shadcn.com
- **Vite**: https://vitejs.dev
- **Git Guide**: https://git-scm.com/book

---

## 🎯 Próximos Passos

1. **Explore os algoritmos**: Mude os valores de complexidade e veja como a arte muda
2. **Crie novas paletas**: Adicione cores que você gosta
3. **Implemente novos algoritmos**: Tente adicionar um algoritmo próprio
4. **Compartilhe no GitHub**: Faça commits e push de suas mudanças
5. **Faça deploy**: Publique sua aplicação online

---

## ❓ Perguntas Frequentes

**P: Posso usar este projeto comercialmente?**
R: Sim! O projeto está sob licença MIT, permitindo uso comercial.

**P: Como adiciono autenticação de usuários?**
R: Este é um projeto frontend-only. Para adicionar autenticação, você precisaria de um backend (Node.js, Python, etc.).

**P: Posso mudar a interface?**
R: Sim! Todos os componentes estão em `client/src/components/` e podem ser customizados.

**P: Como melhoro a performance?**
R: Use React DevTools para profiling, otimize re-renders com `useMemo` e `useCallback`.

---

**Criado com ❤️ usando React, TypeScript e Tailwind CSS**

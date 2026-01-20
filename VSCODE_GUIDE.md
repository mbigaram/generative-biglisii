# 🎯 Guia VS Code: Configuração e Atalhos Essenciais

Um guia prático para usar VS Code como um profissional ao desenvolver o Advanced Art Studio.

---

## 🚀 Primeiros Passos

### Abrir o Projeto

```bash
# Na pasta do projeto
code .
```

Ou abra VS Code e vá em **File** → **Open Folder** → selecione a pasta do projeto.

---

## 📦 Extensões Recomendadas

Instale estas extensões para melhorar sua produtividade:

| Extensão | ID | Função |
|----------|----|---------| 
| **ES7+ React/Redux** | dsznajder.es7-react-js-snippets | Snippets para React |
| **Tailwind CSS IntelliSense** | bradlc.vscode-tailwindcss | Autocomplete Tailwind |
| **Prettier** | esbenp.prettier-vscode | Formatação de código |
| **GitLens** | eamodio.gitlens | Histórico Git integrado |
| **Thunder Client** | rangav.vscode-thunder-client | Testar APIs |
| **Error Lens** | usernamehw.errorlens | Erros inline |
| **Path Intellisense** | christian-kohler.path-intellisense | Autocomplete de caminhos |

### Instalar Extensões

1. Clique no ícone de extensões (quadrado no menu esquerdo)
2. Procure pela extensão
3. Clique em **Install**

---

## ⌨️ Atalhos Essenciais

### Navegação

| Atalho | Ação |
|--------|------|
| `Ctrl+P` (Cmd+P) | Abrir arquivo rapidamente |
| `Ctrl+Shift+P` (Cmd+Shift+P) | Abrir Command Palette |
| `Ctrl+B` (Cmd+B) | Alternar sidebar |
| `Ctrl+J` (Cmd+J) | Alternar terminal |
| `Ctrl+~` (Cmd+~) | Abrir/fechar terminal |
| `Ctrl+Tab` | Alternar entre abas |
| `Ctrl+Shift+Tab` | Alternar entre abas (reverso) |

### Edição

| Atalho | Ação |
|--------|------|
| `Ctrl+/` (Cmd+/) | Comentar/descomentar linha |
| `Alt+↑/↓` (Opt+↑/↓) | Mover linha para cima/baixo |
| `Shift+Alt+↑/↓` | Duplicar linha |
| `Ctrl+D` (Cmd+D) | Selecionar próxima ocorrência |
| `Ctrl+Shift+L` (Cmd+Shift+L) | Selecionar todas as ocorrências |
| `Ctrl+H` (Cmd+H) | Find and Replace |
| `Ctrl+Shift+Enter` | Inserir linha acima |
| `Ctrl+Enter` | Inserir linha abaixo |

### Formatação

| Atalho | Ação |
|--------|------|
| `Shift+Alt+F` (Opt+Shift+F) | Formatar documento |
| `Ctrl+K Ctrl+F` | Formatar seleção |

### Debug

| Atalho | Ação |
|--------|------|
| `F5` | Iniciar debug |
| `F9` | Toggle breakpoint |
| `F10` | Step over |
| `F11` | Step into |

---

## 🎨 Configurações Recomendadas

### Abrir settings.json

1. Pressione `Ctrl+Shift+P` (Cmd+Shift+P)
2. Digite: `Preferences: Open Settings (JSON)`
3. Adicione:

```json
{
  // Formatação
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },

  // Editor
  "editor.fontSize": 14,
  "editor.fontFamily": "Fira Code, Consolas, monospace",
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "editor.wordWrap": "on",
  "editor.minimap.enabled": false,

  // Tema
  "workbench.colorTheme": "One Dark Pro",
  "workbench.iconTheme": "Material Icon Theme",

  // Intellisense
  "editor.quickSuggestions": {
    "other": true,
    "comments": false,
    "strings": false
  },

  // Tailwind
  "tailwindCSS.experimental.classRegex": [
    ["clsx\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
  ]
}
```

---

## 🔍 Debugging React

### Usar React DevTools

1. Instale a extensão **React Developer Tools** no navegador
2. Abra DevTools (F12)
3. Vá na aba **Components** ou **Profiler**

### Adicionar Breakpoints

1. Clique no número da linha (margem esquerda)
2. Um ponto vermelho aparecerá
3. Quando o código atingir esse ponto, a execução pausará

### Console do Navegador

Pressione F12 e vá na aba **Console** para ver logs:

```typescript
console.log('Valor:', variavel);
console.error('Erro:', erro);
console.warn('Aviso:', aviso);
```

---

## 📁 Estrutura de Pastas - Navegação Rápida

Use `Ctrl+P` para abrir arquivos rapidamente:

```
Ctrl+P → "ArtStudio" → Enter
Ctrl+P → "useArtGenerator" → Enter
Ctrl+P → "App.tsx" → Enter
```

### Organização Sugerida

```
client/src/
├── pages/           (Rotas principais)
├── components/      (Componentes reutilizáveis)
├── hooks/           (Lógica customizada)
├── contexts/        (Estado global)
├── lib/             (Utilitários)
└── App.tsx          (Raiz)
```

---

## 🔧 Snippets Customizados

### Criar Snippet

1. Pressione `Ctrl+Shift+P` (Cmd+Shift+P)
2. Digite: `Preferences: Configure User Snippets`
3. Selecione `typescriptreact.json`
4. Adicione:

```json
{
  "React Component": {
    "prefix": "rfc",
    "body": [
      "import { FC } from 'react';",
      "",
      "interface Props {",
      "  $1",
      "}",
      "",
      "const ${2:Component}: FC<Props> = ({ $3 }) => {",
      "  return (",
      "    <div>",
      "      $4",
      "    </div>",
      "  );",
      "};",
      "",
      "export default ${2:Component};"
    ]
  },
  "useCallback Hook": {
    "prefix": "ucb",
    "body": [
      "const ${1:functionName} = useCallback(($2) => {",
      "  $3",
      "}, [$4]);"
    ]
  },
  "useState Hook": {
    "prefix": "ust",
    "body": [
      "const [${1:state}, set${1/(.)/\\u$1/}] = useState<${2:type}>(${3:initialValue});"
    ]
  }
}
```

### Usar Snippets

Digite o prefixo e pressione `Tab`:

```
rfc → Tab  (cria componente React)
ucb → Tab  (cria useCallback)
ust → Tab  (cria useState)
```

---

## 🚀 Terminal Integrado

### Abrir Terminal

Pressione `` Ctrl+` `` (backtick) ou `Ctrl+J`

### Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Verificar tipos TypeScript
pnpm check

# Formatar código
pnpm format

# Git commands
git status
git add .
git commit -m "Mensagem"
git push
```

---

## 🎯 Workflow Profissional

### 1. Abrir Projeto

```bash
code .
```

### 2. Iniciar Servidor

```bash
pnpm dev
```

### 3. Abrir em Dois Painéis

1. Abra um arquivo
2. Pressione `Ctrl+\` para dividir editor
3. Abra outro arquivo no painel direito

### 4. Usar Terminal

Pressione `` Ctrl+` `` para abrir terminal na parte inferior

### 5. Debugar

Pressione F12 no navegador para abrir DevTools

### 6. Fazer Commit

```bash
git add .
git commit -m "Descrição da mudança"
git push
```

---

## 🔗 Integração com Git

### GitLens - Visualizar Histórico

1. Instale a extensão GitLens
2. Clique em um arquivo
3. Veja o histórico de commits na aba **GitLens**

### Blame - Ver Quem Mudou

1. Clique no número da linha
2. Veja quem fez a mudança e quando

### Branches

Use a paleta de comandos:

```
Ctrl+Shift+P → Git: Create Branch
Ctrl+Shift+P → Git: Checkout to
```

---

## 💡 Dicas Profissionais

### 1. Usar Workspaces

Para trabalhar em múltiplos projetos:

1. **File** → **Add Folder to Workspace**
2. Selecione múltiplas pastas
3. **File** → **Save Workspace As**

### 2. Usar Tasks

Para automatizar comandos:

1. **Terminal** → **Configure Tasks**
2. Crie uma task para `pnpm dev`
3. Pressione `Ctrl+Shift+B` para executar

### 3. Usar Emmet

Escreva HTML rapidamente:

```
div.container>section.hero>h1
```

Pressione `Tab` para expandir!

### 4. Finder/Explorer Integrado

Pressione `Ctrl+Shift+E` para abrir o Explorer de arquivos

---

## 🎨 Temas Recomendados

Instale estes temas:

- **One Dark Pro** - Tema escuro elegante
- **Dracula** - Tema popular com boas cores
- **Nord** - Tema com cores frias
- **Gruvbox** - Tema quente e confortável

---

## ⚙️ Troubleshooting VS Code

### Problema: Intellisense não funciona

**Solução**: Reinicie o servidor de linguagem

```
Ctrl+Shift+P → TypeScript: Restart TS Server
```

### Problema: Prettier não formata

**Solução**: Defina como formatter padrão

```
Ctrl+Shift+P → Preferences: Open Settings (JSON)
```

Adicione:

```json
"editor.defaultFormatter": "esbenp.prettier-vscode",
"editor.formatOnSave": true
```

### Problema: Extensões não aparecem

**Solução**: Recarregue VS Code

```
Ctrl+Shift+P → Developer: Reload Window
```

---

## 📚 Recursos

- **VS Code Docs**: https://code.visualstudio.com/docs
- **Keyboard Shortcuts**: https://code.visualstudio.com/docs/getstarted/keybindings
- **Extensions Marketplace**: https://marketplace.visualstudio.com/vscode

---

**Desenvolvendo com VS Code como um profissional! 🚀**

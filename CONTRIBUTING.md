# 🤝 Guia de Contribuição

Obrigado por considerar contribuir com o **Advanced Art Studio**! Este documento fornece diretrizes e instruções para contribuir.

---

## 📋 Código de Conduta

Todos os contribuidores devem seguir nosso Código de Conduta:

- Seja respeitoso com outros contribuidores
- Aceite críticas construtivas
- Foque no que é melhor para a comunidade
- Mostre empatia com outros membros

---

## 🚀 Como Contribuir

### 1. Reportar Bugs

Se encontrou um bug:

1. **Verifique se já foi reportado** - Procure em [Issues](https://github.com/seu-usuario/advanced-art-generator/issues)
2. **Crie um novo Issue** com:
   - Título descritivo
   - Descrição clara do problema
   - Passos para reproduzir
   - Comportamento esperado vs. atual
   - Screenshots (se aplicável)
   - Seu ambiente (OS, navegador, versão do Node)

### 2. Sugerir Melhorias

Para sugerir uma feature:

1. **Verifique se já foi sugerida** em [Discussions](https://github.com/seu-usuario/advanced-art-generator/discussions)
2. **Crie uma Discussion** com:
   - Título claro
   - Descrição detalhada
   - Casos de uso
   - Exemplos de implementação (opcional)

### 3. Enviar Pull Request

#### Preparação

```bash
# 1. Fork o repositório
# (Clique em "Fork" no GitHub)

# 2. Clone seu fork
git clone https://github.com/seu-usuario/advanced-art-generator.git
cd advanced-art-generator

# 3. Adicione upstream
git remote add upstream https://github.com/usuario-original/advanced-art-generator.git

# 4. Crie uma branch
git checkout -b feature/sua-feature
```

#### Desenvolvimento

```bash
# 1. Instale dependências
pnpm install

# 2. Inicie o servidor
pnpm dev

# 3. Faça suas mudanças
# (Veja seções abaixo para padrões)

# 4. Teste suas mudanças
pnpm check        # Verificar tipos
pnpm format       # Formatar código

# 5. Commit com mensagem descritiva
git add .
git commit -m "feat: adicionar novo algoritmo de arte"

# 6. Push para seu fork
git push origin feature/sua-feature
```

#### Submeter PR

1. Vá para seu fork no GitHub
2. Clique em **"Compare & pull request"**
3. Preencha o template do PR com:
   - Descrição clara das mudanças
   - Referência a issues relacionadas (#123)
   - Screenshots/GIFs (se aplicável)
   - Checklist de verificação

---

## 📝 Padrões de Código

### Mensagens de Commit

Use o padrão Conventional Commits:

```
type(scope): subject

body

footer
```

**Types:**
- `feat` - Nova feature
- `fix` - Correção de bug
- `docs` - Documentação
- `style` - Formatação, sem mudanças lógicas
- `refactor` - Refatoração de código
- `perf` - Melhoria de performance
- `test` - Adicionar testes
- `chore` - Manutenção, dependências

**Exemplos:**

```
feat(art-generator): add wave simulation algorithm

- Implement sine wave generation
- Add wave amplitude control
- Support multiple wave frequencies

Closes #42
```

```
fix(ui): canvas not rendering on mobile devices

- Fix canvas dimensions calculation
- Add responsive breakpoints
- Test on iPhone and Android
```

### Estilo de Código

Seguimos o padrão do projeto:

- **TypeScript** para type safety
- **Prettier** para formatação (automático)
- **ESLint** para linting
- **Tailwind CSS** para styling

```typescript
// ✅ Bom
const generateArt = useCallback((config: ArtConfig) => {
  const random = seededRandom(config.seed);
  const colors = colorPalettes[config.colorScheme];
  // ...
}, [seededRandom, colorPalettes]);

// ❌ Ruim
const generateArt = (config) => {
  let random = seededRandom(config.seed)
  var colors = colorPalettes[config.colorScheme]
  // ...
}
```

### Componentes React

```typescript
// ✅ Bom - Functional component com tipos
interface Props {
  title: string;
  onClick: () => void;
}

const MyComponent: FC<Props> = ({ title, onClick }) => {
  return (
    <button onClick={onClick} className="px-4 py-2">
      {title}
    </button>
  );
};

export default MyComponent;

// ❌ Ruim - Sem tipos, class component
class MyComponent extends React.Component {
  render() {
    return <button onClick={this.props.onClick}>{this.props.title}</button>;
  }
}
```

---

## 🎨 Adicionando Novos Algoritmos

### Template

```typescript
// Em client/src/hooks/useArtGenerator.ts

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

### Checklist

- [ ] Função usa `useCallback` para otimização
- [ ] Função aceita `ArtConfig` como parâmetro
- [ ] Usa `seededRandom` para reproduzibilidade
- [ ] Usa `colorPalettes` para cores
- [ ] Adicionar ao switch case em `generateArt()`
- [ ] Atualizar tipo `ArtConfig`
- [ ] Adicionar opção no select em `ArtStudio.tsx`
- [ ] Testar com diferentes paletas
- [ ] Testar com diferentes valores de complexidade

---

## 🧪 Testando

### Antes de Submeter

```bash
# Verificar tipos TypeScript
pnpm check

# Formatar código
pnpm format

# Build para produção
pnpm build

# Testar no navegador
pnpm dev
```

### Teste Manual

1. Teste com diferentes navegadores (Chrome, Firefox, Safari)
2. Teste em mobile (DevTools → Toggle device toolbar)
3. Teste com diferentes paletas de cores
4. Teste com diferentes valores de sliders
5. Teste a exportação de imagens
6. Teste a galeria local (localStorage)

---

## 📚 Documentação

Se sua mudança afeta a funcionalidade:

1. Atualize o README.md
2. Atualize o SETUP_GUIDE.md se necessário
3. Adicione comentários no código
4. Documente tipos TypeScript

---

## 🔄 Processo de Review

1. **Verificação Automática** - CI/CD verifica tipos e build
2. **Review de Código** - Mantenedores revisam o PR
3. **Solicitação de Mudanças** - Se necessário, faça ajustes
4. **Aprovação** - PR é aprovado
5. **Merge** - Código é integrado

---

## 📦 Dependências

Antes de adicionar uma nova dependência:

1. **Verifique se já existe** - Talvez já tenhamos algo similar
2. **Considere alternativas** - Existem opções mais leves?
3. **Justifique no PR** - Explique por que é necessária
4. **Verifique licença** - Compatível com MIT?

---

## 🐛 Encontrou um Bug de Segurança?

**NÃO** abra um issue público. Em vez disso:

1. Email: seu-email@example.com
2. Descreva o bug em detalhes
3. Aguarde resposta antes de divulgar

---

## 💡 Ideias para Contribuir

Se não sabe por onde começar:

- [ ] Adicionar novo algoritmo de geração
- [ ] Adicionar nova paleta de cores
- [ ] Melhorar performance
- [ ] Melhorar acessibilidade
- [ ] Melhorar documentação
- [ ] Corrigir typos
- [ ] Adicionar testes
- [ ] Melhorar UI/UX
- [ ] Traduzir para outro idioma
- [ ] Criar exemplos

---

## 🎓 Recursos

- [GitHub Flow Guide](https://guides.github.com/introduction/flow/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [React Best Practices](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## ❓ Dúvidas?

- 📖 Leia o [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- 💬 Abra uma [Discussion](https://github.com/seu-usuario/advanced-art-generator/discussions)
- 🐛 Procure em [Issues](https://github.com/seu-usuario/advanced-art-generator/issues)

---

**Obrigado por contribuir! 🙏**

Sua ajuda torna este projeto melhor para todos!

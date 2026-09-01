# Canil Patas & Cia

Site profissional para o Canil Patas & Cia — plataforma de adoção responsável de cães.

## Tecnologias

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **remark** (renderização de markdown para o blog)

## Estrutura do Projeto

```
src/
  app/              # Rotas e páginas
    page.tsx        # Home
    layout.tsx      # Layout global + SEO
    adocao/         # Catálogo de cães com filtros
    sobre/          # História, valores e equipe
    blog/           # Artigos com renderização markdown
    contato/        # Formulário + mapa
    sitemap.ts      # Sitemap para SEO
    robots.ts       # Configuração de robots.txt
    not-found.tsx   # Página 404
  components/       # Componentes reutilizáveis
  config/           # Configurações centrais (site.ts)
  data/             # Dados mockados (dogs, blog)
  hooks/            # Hooks customizados
  lib/              # Utilitários (markdown, cn)
```

## Funcionalidades

- **Home** — Hero animado, estatísticas com contadores, cães em destaque, etapas de adoção, depoimentos, CTA
- **Adoção** — Catálogo com busca por nome/raça, filtros de porte e sexo, FAQ interativo
- **Sobre** — Timeline histórica, missão, valores, equipe
- **Blog** — Lista de artigos, leitura com renderização markdown, metadados SEO
- **Contato** — Formulário com validação, informações de contato, mapa
- **Responsivo** — Layout adaptável para mobile, tablet e desktop
- **Acessibilidade** — Navegação por teclado, labels ARIA, foco visível
- **SEO** — Sitemap, robots.txt, Open Graph, meta tags dinâmicas

## Como Executar

```bash
npm run dev      # Iniciar servidor de desenvolvimento
npm run build    # Build de produção
npm start        # Iniciar servidor de produção
npm run lint     # Verificar linting
```

## Configuração

O arquivo `src/config/site.ts` contém todas as informações do site (nome, telefone, endereço, redes sociais). Altere essas configurações para personalizar o site.

## Deploy

O projeto pode ser deployado em qualquer plataforma que suporte Next.js:

- [Vercel](https://vercel.com) (recomendado)
- Netlify
- Railway
- AWS Amplify

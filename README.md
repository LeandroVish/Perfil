# Portfólio — Leandro

Site pessoal em Vue 3 + TypeScript + Vite + Tailwind CSS.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy na Vercel

1. Importe o repositório em [vercel.com](https://vercel.com).
2. A Vercel detecta **Vite** automaticamente.
3. Confirme:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.

O arquivo `vercel.json` já inclui o rewrite de SPA, então rotas como `/sobre` e `/pensamentos` funcionam ao recarregar a página.

## Estrutura principal

- `src/pages/` — rotas do site
- `src/data/` — conteúdo (perfil, sobre, gostos, pensamentos)
- `public/img-painel/` — fotos da galeria
- `public/gallery/` — assets do tema Minecraft
- `public/sons/` — efeitos sonoros da página Pensamentos

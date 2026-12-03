# Marcelo Ramos — Project Management · PMO · Governance · Digital Transformation

Portfólio profissional de **Marcelo Henrique Ramos**, posicionado prioritariamente em **Project Management, PMO, Portfolio & Project Governance, Agile/Hybrid Delivery e Digital Transformation**.

A apresentação combina trajetória profissional e cases que evidenciam liderança, governança, capacidade de estruturar produtos e integração entre negócio e tecnologia. Microsoft Dynamics 365 permanece como diferenciação técnica relevante. Produtos digitais ficam organizados em **Innovation Lab** como demonstração complementar de iniciativa e product thinking.

## Cases atuais

- CapacityOne — Portfolio Governance & Capacity Planning
- Cronos Obsidian — Product & Delivery Governance
- Integração ERP–CRM — Enterprise CRM Delivery
- FluentWay English — Complex Product Delivery
- Work Intelligence Hub — Operational Intelligence & AI Governance

## Estrutura pública

- `/` — apresentação executiva
- `/projetos/` — cases profissionais
- `/expertise/` — core expertise, método e ecossistemas de trabalho
- `/sobre/` — trajetória, formação, certificações e recomendações
- `/innovation-lab/` — produtos, experimentos e soluções digitais
- `/contato/` — conexões profissionais

Cases e produtos possuem URLs estáticas próprias, canonical e metadata individual.

## Arquitetura

- HTML estático compatível com GitHub Pages
- Home gerada com componentes do Material UI e CSS extraído no build, com as demais páginas em HTML estático
- JavaScript mínimo para navegação e acessibilidade, sem React no navegador
- Sem banco de dados, backend, login ou checkout
- Conteúdo de referência em `data.js`
- Rotas estratégicas sem hash routing
- JSON-LD `Person/ProfilePage`
- Open Graph / Twitter Cards
- `sitemap.xml` e `robots.txt`

## Internacionalização

A estrutura de rotas permite uma futura versão em inglês com revisão editorial dedicada. Atualmente, o conteúdo público está em PT-BR.

## Publicação

GitHub Pages: `https://marcelohr100-bit.github.io/marcelo-ramos-portfolio/`

Branch: `main` · pasta: `/ (root)`

## Qualidade

Depois de editar `scripts/render-home.jsx`, `scripts/home-head.html` ou o conteúdo público em `data.js`, regenere os arquivos estáticos e confira o resultado:

```bash
npm ci
npm run build
npm run check:home
```

O GitHub Pages serve os arquivos gerados diretamente da raiz.

Execute:

```bash
node qa.mjs
```

A suíte verifica posicionamento, cases, rotas, metadata, canonical, Open Graph, JSON-LD, sitemap, links de produtos, certificações, recomendações e ausência de hash routing estratégico.

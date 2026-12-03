# Mini Loja +praTi - Comparativo de Estilização em React

Projeto desenvolvido como parte de uma atividade proposta pela formação **+praTI**, implementando a mesma tela de e-commerce em quatro abordagens diferentes de estilização com React e Vite:

1. `01-css-global/` - CSS Global com variáveis CSS — [Acessar demo](https://mini-loja-react-zeta.vercel.app)
2. `02-css-modules/` - CSS Modules (`*.module.css`) — [Acessar demo](https://02-css-modules.vercel.app)
3. `03-tailwind/` - Tailwind CSS (`darkMode: 'class'`) — [Acessar demo](https://03-tailwind.vercel.app)
4. `04-styled-components/` - `styled-components` com `ThemeProvider` e props — [Acessar demo](https://04-styled-components.vercel.app)

## O que cada versão implementa

- Navbar fixa com logo, busca de produtos em tempo real, alternância de tema claro/escuro persistida em `localStorage` e carrinho interativo
- Grid responsivo nos breakpoints exatos (`<=480px`: 1 col, `481-768px`: 2 cols, `769-1024px`: 3 cols, `>=1025px`: 4 cols)
- Produtos da DummyJSON API (busca via `/products/search?q=...` e fallback local), imagem 1:1 com `loading="lazy"`, tag `Novo`/`Promo`, título limitado a 2 linhas, avaliação (`★`), preço formatado e seletor de quantidade `- / +` direto no card e no modal do carrinho
- Componente `Button` com variantes `solid`, `outline` e `ghost` + estado `disabled`
- `Skeleton` de carregamento preservando o layout sem deslocamento
- Navegação por teclado, `:focus-visible` e atributos `aria-*`

## Como executar qualquer versão

```bash
git clone https://github.com/mgbmoura/mini-loja-react.git
cd mini-loja-react/01-css-global   # ou 02-css-modules / 03-tailwind / 04-styled-components
npm install
npm run dev
```

## Autor

Marcelo Giulian - [GitHub](https://github.com/mgbmoura) | [LinkedIn](https://www.linkedin.com/in/marcelo-giulian)

# DEBITAE - planejamento financeiro pessoal

Tela de **Visão geral (Dashboard)** do projeto Fintech **Debitae**, desenvolvida com HTML, CSS e Tailwind CSS.

## Como abrir

Basta abrir o arquivo `index.html` no navegador. O CSS do Tailwind já está compilado em `css/tailwind.css`, então a página funciona sem instalar nada e sem internet.

## Estrutura

```
index.html          → estrutura da tela (HTML)
css/tailwind.css    → CSS gerado pelo Tailwind CSS
css/style.css       → estilos próprios do projeto
src/input.css       → arquivo de entrada do Tailwind (componentes com @apply)
tailwind.config.js  → cores e fontes da identidade visual
img/                → imagens
```

## Identidade visual

- Logo: "debitae" em minúsculas, fonte Unbounded, com o "ae" em laranja
- Fonte da interface: Host Grotesk
- Cor de destaque: `#E34F19`

## Recompilar o Tailwind (opcional)

```
npm install -D tailwindcss@3
npx tailwindcss -i ./src/input.css -o ./css/tailwind.css --minify
```

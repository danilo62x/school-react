# Gestão Escolar / React

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Sistema de gestão escolar em React 19 + Tailwind: site público (cursos, sobre, contato) e área administrativa (secretaria) com dashboard (alunos, turmas, mensalidades, frequência), alunos, turmas, professores, notas/boletim, frequência e financeiro. i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Alunos, turmas e professores
- Notas/boletim e frequência
- Financeiro: mensalidades
- Dashboard: matrículas e inadimplência
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Cursos: Vitrine pública
- Alunos: Matrículas e turmas
- Boletim: Notas e frequência
- Dashboard: Mensalidades e KPIs

## Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS v4
- Zustand
- React Router 7
- ApexCharts
- Formik

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `secretaria@escola.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  app, layout, school, ui
├── data/
├── hooks/
├── i18n/  locales
├── lib/
├── pages/  app, public
├── stores/
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- Vue 3: https://github.com/danilo62x/school-vue3
- Angular 19: https://github.com/danilo62x/school-angular
- Laravel 11: https://github.com/danilo62x/school-laravel
- HTML estático: https://github.com/danilo62x/school-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.

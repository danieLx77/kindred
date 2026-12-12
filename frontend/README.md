# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Kindred Explore

A rota `/explore` usa o contrato atual de `GET /api/v1/projects`. A busca envia `q` e a paginação envia o cursor opaco. Links de categorias e buscas populares geram consultas textuais. O seletor de causa preenche o campo de busca e o controle de localização direciona o usuário à busca textual. O chip indica o termo enviado e sua remoção volta ao início do catálogo.

Para evoluir os resultados, o backend precisará definir os parâmetros e a semântica de filtros por causa e localização, mais recentes, destaque, urgência e ordenação. Hoje a Explore preserva a ordem retornada pelo catálogo e oferece navegação Anterior/Próxima e retorno à primeira página. A resposta atual informa a página corrente e o próximo cursor. Contagem total e navegação direta por número dependem de dados e mecanismos adicionais.

Os cards consomem os projetos retornados pela API Kindred. Para validação local, os testes interceptam a resposta com MSW. As fotos das categorias são as variantes ilustrativas da landing, usadas com os enquadramentos da Explore. O texto editorial dos exemplos permanece na especificação visual local.

# Catálogo de Livros - Harry Potter

Aplicação Front-End desenvolvida em React com Vite para consulta e visualização de livros da saga Harry Potter por meio da PotterAPI.

## Funcionalidades

- Consulta sob demanda à API pública ao clicar em **Buscar Livros** (sem requisições automáticas ao abrir a aplicação).
- Exibição de estado de carregamento (**Carregando livros...**) com bloqueio do botão durante a requisição e tratamento de mensagens de erro.
- Listagem dinâmica apresentando apenas o **título** e o **ano de publicação** de cada obra.
- Cartão de detalhes interativo exibindo **capa**, **título**, **ano de publicação**, **número de páginas** e **descrição** ao selecionar um livro.
- Botão **Limpar seleção** para retornar a visualização de detalhes ao estado inicial.
- Interface responsiva adaptada para desktop e dispositivos móveis.

## Tecnologias Utilizadas

- **React** (Componentes funcionais, Props e `useState`)
- **JavaScript (ES6+)**
- **CSS3**
- **Fetch API**
- **Vite**

## API Consumida

- **Documentação:** [fedeperin/potterapi](https://github.com/fedeperin/potterapi)
- **Endpoint (`GET`):** `https://potterapi-fedeperin.vercel.app/en/books`

## Estrutura do Projeto

```text
potter-books/
├── public/
├── src/
│   ├── components/
│   │   ├── BookDetails/
│   │   │   ├── BookDetails.css
│   │   │   └── BookDetails.jsx
│   │   ├── BookItem/
│   │   │   ├── BookItem.css
│   │   │   └── BookItem.jsx
│   │   └── BookList/
│   │       ├── BookList.css
│   │       └── BookList.jsx
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

## Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/GiovannaLima1/potter-books.git](https://github.com/GiovannaLima1/potter-books.git)
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd potter-books
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Abra o endereço exibido no terminal (geralmente `http://localhost:5173`) no navegador.
# To-Do App

Um aplicativo simples de lista de tarefas feito com HTML, CSS e JavaScript puro.

## Como rodar

1. Clone o repositório
2. Copie o arquivo de configuração:
   ```
   cp config.example.js config.js
   ```
3. Edite o `config.js` com suas preferências (nome, cor, mensagem)
4. Abra o `index.html` no navegador — pronto!

## Estrutura do projeto

```
todo-app/
├── index.html          # Página principal
├── style.css           # Estilos
├── app.js              # Lógica da aplicação
├── config.js           # Suas configurações locais (não vai pro git!)
├── config.example.js   # Template de configuração (vai pro git)
├── .gitignore          # Arquivos ignorados pelo git
└── README.md           # Este arquivo
```

## Sobre o config.js

O arquivo `config.js` funciona como um `.env` em projetos maiores:

- Contém configurações que variam por pessoa/ambiente
- Está listado no `.gitignore`, então **nunca vai para o repositório**
- O `config.example.js` serve de guia para quem clonar o projeto

Isso é uma boa prática para não expor dados sensíveis (como chaves de API) no GitHub.

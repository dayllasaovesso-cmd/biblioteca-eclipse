# 🌸 Biblioteca Eclipse

## Sobre o projeto

A Biblioteca Eclipse é uma aplicação web desenvolvida para facilitar a exploração de livros e simular o funcionamento de uma biblioteca digital.

A interface possui uma identidade visual em tons de rosa, com suporte ao tema claro e escuro e adaptação para diferentes tamanhos de tela.

## Tecnologias utilizadas

- React 18
- JavaScript
- Vite
- Tailwind CSS v4
- shadcn/ui
- Git e GitHub

## Funcionalidades

- Catálogo com 10 livros e 5 gêneros literários.
- Filtragem de livros por categoria.
- Empréstimos e devoluções.
- Bloqueio de empréstimos duplicados.
- Contadores dinâmicos.
- Consulta assíncrona de disponibilidade.
- Formulário de reservas com validação de e-mail.
- Diário com as cinco atividades mais recentes.
- Tema claro e escuro.
- Interface responsiva.

## Como executar o projeto

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Organização dos componentes

- Header: cabeçalho, contador e controle de tema.
- Footer: informações da biblioteca.
- BookCard: apresentação individual dos livros.
- BookGrid: organização responsiva do catálogo.
- FilterBar: seleção de categorias.
- LoanPanel: gerenciamento dos empréstimos.
- ReservationForm: formulário de reservas.
- ActivityPanel: registro das atividades recentes.

## Decisões técnicas

O projeto utiliza componentes funcionais e hooks do React.

O App.jsx centraliza os estados de empréstimos, filtros e tema.

As listas são atualizadas de maneira imutável, utilizando métodos como filter e o operador spread.

O Tailwind CSS permite construir uma interface responsiva, enquanto o shadcn/ui fornece componentes reutilizáveis.

Os empréstimos, reservas e consultas são simulados, sem banco de dados ou envio real de e-mails.

## Event Loop

A ordem de execução é:

1. sincrono
2. microtask
3. macrotask

Primeiramente, o código síncrono é executado na Call Stack.

Quando a pilha está vazia, as microtasks, como callbacks de Promises, são processadas.

Depois, as macrotasks, como callbacks do setTimeout, são executadas.

Na Biblioteca Eclipse, a consulta de disponibilidade utiliza Promise e setTimeout para simular uma resposta assíncrona após 1,5 segundo.

## Padrão Observer

O Event Bus permite publicar eventos e notificar os observadores inscritos.

O ActivityPanel utiliza useEffect para realizar a inscrição e cancelar a inscrição quando o componente é desmontado.

O painel mantém somente as cinco atividades mais recentes.

```mermaid
flowchart TD
    A[Empréstimos e devoluções] --> D[Event Bus]
    B[Filtros e reservas] --> D
    C[Consulta de disponibilidade] --> D
    D -->|Notificação| E[ActivityPanel]
    E -->|subscribe| D
    E --> F[Diário de atividades]
```

## Capturas de tela

### Desktop

![Versão desktop](screenshots/desktop.png)

### Tema escuro

![Tema escuro](screenshots/dark.png)

### Mobile

![Versão mobile](screenshots/mobile.png)

## Informações acadêmicas

- Instituição: IFMS - Campus Nova Andradina
- Disciplina: PTAC2
- Professor: André L. Violin
- Trabalho 02 - Biblioteca Digital
- Ano: 2026

## Histórico de commits

- `1d1f651` - Configuração do ambiente da Biblioteca Eclipse.
- `5fabec3` - Criação do catálogo literário.
- `93b92c7` - Criação do cabeçalho e rodapé.
- `fba13b6` - Desenvolvimento dos cards e grade responsiva.
- `6118350` - Implementação dos filtros e estante de leitura.
- `73bf512` - Implementação das reservas e diário de atividades.
- `56a81e6` - Implementação da consulta assíncrona.
- `38c2e1c` - Integração das funcionalidades da biblioteca.
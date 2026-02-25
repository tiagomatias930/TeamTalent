# 📋 Candidate Management System

Sistema full-stack para gestão de candidatos a vagas de emprego, com dashboard de estatísticas, listagem com pesquisa e formulário de registo.

---

## ✨ Funcionalidades

- **Dashboard** — Visão geral com estatísticas (total de candidatos, registos recentes, experiência média, candidatos aprovados)
- **Listagem de Candidatos** — Tabela completa com pesquisa em tempo real, filtragem por nome/email/posição e opção de eliminar
- **Registo de Candidatos** — Formulário com validação para adicionar novos candidatos (nome, email, telefone, posição, experiência)
- **Animações** — Transições suaves com Framer Motion
- **API REST** — Backend com Express.js e base de dados SQLite

---

## 🛠️ Tech Stack

| Camada     | Tecnologia                                                       |
| ---------- | ---------------------------------------------------------------- |
| Frontend   | React 19, TypeScript, React Router, Tailwind CSS 4, Lucide Icons |
| Animações  | Motion (Framer Motion)                                           |
| Backend    | Express.js, Node.js                                              |
| Base Dados | SQLite (better-sqlite3)                                          |
| Bundler    | Vite 6                                                           |

---

## 📁 Estrutura do Projecto

```
├── server.ts                  # Servidor Express + API REST + Vite middleware
├── vite.config.ts             # Configuração do Vite
├── package.json
├── tsconfig.json
└── src/
    ├── App.tsx                # Rotas da aplicação
    ├── main.tsx               # Entry point React
    ├── types.ts               # Tipos TypeScript (Candidate, NewCandidate)
    ├── utils.ts               # Utilitários (cn para classes Tailwind)
    ├── index.css              # Estilos globais
    └── components/
        ├── Layout.tsx         # Layout com barra de navegação lateral
        ├── Dashboard.tsx      # Página de estatísticas
        ├── CandidateList.tsx  # Listagem e pesquisa de candidatos
        └── CandidateForm.tsx  # Formulário de registo
```

---

## 🔌 API Endpoints

| Método   | Endpoint               | Descrição                    |
| -------- | ---------------------- | ---------------------------- |
| `GET`    | `/api/candidates`      | Listar todos os candidatos   |
| `POST`   | `/api/candidates`      | Criar novo candidato         |
| `DELETE` | `/api/candidates/:id`  | Eliminar candidato por ID    |

---

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v18+)

### Instalação

```bash
# 1. Instalar dependências
npm install

# 2. (Opcional) Configurar a chave da API Gemini no ficheiro .env.local
GEMINI_API_KEY=your_key_here

# 3. Iniciar o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em **http://localhost:3000**.

### Outros Comandos

| Comando           | Descrição                          |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento |
| `npm run build`   | Gera o build de produção           |
| `npm run preview` | Pré-visualiza o build de produção  |
| `npm run clean`   | Remove a pasta `dist`              |
| `npm run lint`    | Verifica tipos TypeScript          |

---

## 📦 Base de Dados

A aplicação utiliza **SQLite** com o ficheiro `candidates.db` criado automaticamente na raiz do projecto. Na primeira execução, a tabela é criada e populada com dados de exemplo (seed).

### Esquema da Tabela `candidates`

| Coluna       | Tipo     | Descrição                       |
| ------------ | -------- | ------------------------------- |
| `id`         | INTEGER  | Chave primária (auto-increment) |
| `name`       | TEXT     | Nome do candidato               |
| `email`      | TEXT     | Email (único)                   |
| `phone`      | TEXT     | Telefone                        |
| `position`   | TEXT     | Posição pretendida              |
| `experience` | INTEGER  | Anos de experiência             |
| `status`     | TEXT     | Estado (default: "Pending")     |
| `created_at` | DATETIME | Data de criação                 |

---

## 📄 Licença

Projecto privado.

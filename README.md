# Plataforma de Despesas Classificadas

Plataforma web moderna para listar e gerenciar despesas classificadas por categoria, com autenticação via Supabase, tema escuro neon e exportação para Excel.

## 🚀 Tecnologias

- **Backend**: Node.js + Express + TypeScript
- **Frontend**: React + Vite + TypeScript + Tailwind CSS
- **Banco de Dados**: Supabase (PostgreSQL)
- **Autenticação**: Supabase Auth
- **Exportação**: ExcelJS

## 📋 Pré-requisitos

- Node.js 18+ e npm/yarn
- Conta no Supabase (https://supabase.com)
- Git

## 🔧 Configuração

### 1. Criar Projeto no Supabase

1. Acesse https://supabase.com e crie um novo projeto
2. Anote a **URL** e as **chaves** (anon key e service_role key)

### 2. Configurar Banco de Dados

1. No Supabase Dashboard, vá em **SQL Editor**
2. Execute o conteúdo do arquivo `supabase/schema.sql`
3. (Opcional) Execute `supabase/seed.sql` para dados de exemplo

### 3. Configurar Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edite `backend/.env` com:
```
SUPABASE_URL=sua_url_do_supabase
SUPABASE_SERVICE_ROLE_KEY=sua_service_role_key
PORT=3001
```

### 4. Configurar Frontend

```bash
cd frontend
npm install
cp .env.example .env
```

Edite `frontend/.env` com:
```
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_anon_key
VITE_API_URL=http://localhost:3001
```

## 🏃 Executando

### Backend

```bash
cd backend
npm run dev
```

O backend estará em `http://localhost:3001`

### Frontend

```bash
cd frontend
npm run dev
```

O frontend estará em `http://localhost:5173`

### HTML Standalone

Abra `standalone/index.html` diretamente no navegador para visualização prévia.

## 📁 Estrutura do Projeto

```
expenses_classifier/
├── backend/           # API Node.js + Express
├── frontend/          # App React + Vite
├── supabase/          # Scripts SQL
├── standalone/         # HTML standalone
└── README.md
```

## 🔐 Autenticação

1. Acesse `/login` no frontend
2. Crie uma conta ou faça login
3. O sistema usa Supabase Auth com RLS (Row Level Security)

## 📊 Funcionalidades

- ✅ Listagem de despesas com filtros
- ✅ Resumo por categoria
- ✅ Exportação para Excel (.xlsx)
- ✅ Autenticação segura
- ✅ Tema escuro neon
- ✅ Responsivo

## 🎨 Tema

- **Cor Neon**: #C6F366
- **Fundo**: Tons escuros (#050605, #0E120E)
- **Fonte**: Inter + Space Grotesk

## 📝 Notas

- Cada usuário só vê suas próprias despesas (RLS)
- A exportação Excel inclui resumo por categoria
- Os filtros são aplicados tanto na listagem quanto na exportação


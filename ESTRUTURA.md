# Estrutura do Projeto

```
expenses_classifier/
├── backend/                    # Backend Node.js + Express + TypeScript
│   ├── src/
│   │   ├── index.ts           # Servidor Express principal
│   │   ├── middleware/
│   │   │   └── auth.ts        # Middleware de autenticação
│   │   ├── routes/
│   │   │   └── expenses.ts   # Rotas de despesas
│   │   └── services/
│   │       └── excelExport.ts # Serviço de exportação Excel
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/                   # Frontend React + Vite + TypeScript
│   ├── src/
│   │   ├── components/        # Componentes React
│   │   │   ├── Filters.tsx
│   │   │   ├── KPICards.tsx
│   │   │   ├── CategorySummaryList.tsx
│   │   │   ├── ExpensesTable.tsx
│   │   │   └── ExportButton.tsx
│   │   ├── pages/             # Páginas
│   │   │   ├── Login.tsx
│   │   │   └── Dashboard.tsx
│   │   ├── lib/               # Bibliotecas e utilitários
│   │   │   ├── supabaseClient.ts
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── .env.example
│
├── supabase/                   # Scripts SQL do Supabase
│   ├── schema.sql             # Schema do banco (tabela + RLS)
│   └── seed.sql               # Dados de exemplo (opcional)
│
├── standalone/                 # HTML standalone para preview
│   └── index.html             # Preview funcional com dados mockados
│
├── README.md                   # Documentação principal
└── ESTRUTURA.md               # Este arquivo
```

## Tecnologias Utilizadas

### Backend
- **Node.js** + **Express**: Servidor HTTP
- **TypeScript**: Tipagem estática
- **Supabase JS**: Cliente para autenticação e banco
- **ExcelJS**: Geração de arquivos Excel
- **Zod**: Validação de dados
- **Helmet**: Segurança HTTP
- **CORS**: Controle de acesso

### Frontend
- **React** + **TypeScript**: Framework UI
- **Vite**: Build tool
- **Tailwind CSS**: Estilização
- **React Router**: Roteamento
- **Axios**: Cliente HTTP
- **Supabase JS**: Autenticação

### Banco de Dados
- **Supabase (PostgreSQL)**: Banco de dados
- **Row Level Security (RLS)**: Segurança por usuário


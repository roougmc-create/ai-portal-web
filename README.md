# AI Tech Portal

Portal completo de tecnologia e inteligência artificial com automação avançada, geração de conteúdo com IA e sistema de monetização.

## 🚀 Tecnologias

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Next.js API Routes
- **Banco de Dados**: PostgreSQL com Prisma ORM
- **Cache**: Redis (ioredis)
- **Autenticação**: NextAuth.js (Credentials + OAuth)
- **IA**: OpenAI API (GPT-4)
- **Deploy**: Docker, Docker Compose, Nginx

## 📋 Funcionalidades

### Sistema de Autenticação
- ✅ Login com email/senha
- ✅ OAuth (Google, GitHub)
- ✅ Proteção de rotas por role (ADMIN, MODERATOR, USER)
- ✅ Middleware de autorização
- ✅ Sessões JWT

### Painel Administrativo
- ✅ Dashboard com métricas em tempo real
- ✅ Gerenciamento de artigos
- ✅ Gerenciamento de usuários
- ✅ Gerenciamento de fontes RSS
- ✅ Gerenciamento de comentários
- ✅ Gerenciamento de postagens sociais
- ✅ Analytics e relatórios
- ✅ Configurações do sistema

### Sistema de Coleta de Conteúdo
- ✅ Coleta automática de feeds RSS
- ✅ Avaliação de credibilidade de fontes
- ✅ Remoção de duplicatas
- ✅ Geração de artigos originais com IA
- ✅ Categorização automática
- ✅ Agendamento baseado em qualidade
- ✅ Atualização de artigos existentes

### Sistema de Qualidade de Conteúdo
- ✅ Avaliação de qualidade com IA
- ✅ Detecção de plágio
- ✅ Análise de SEO
- ✅ Avaliação de tendência
- ✅ Motor de aprendizado
- ✅ Sugestões de melhoria

### Sistema SEO
- ✅ Sitemap XML dinâmico
- ✅ Schema.org (Article, Organization, Website, Breadcrumb)
- ✅ Open Graph
- ✅ Twitter Cards
- ✅ Meta robots configuráveis
- ✅ URLs canônicas
- ✅ robots.txt dinâmico

### Ferramentas Online
- ✅ Gerador de prompts otimizados
- ✅ Resumidor de texto
- ✅ Reescritor com diferentes tons
- ✅ Gerador de ideias de artigos
- ✅ Análise de sentimento
- ✅ Tradutor de textos
- ✅ Corretor gramatical

### Integração com Redes Sociais
- ✅ Geração de conteúdo para Twitter, Facebook, LinkedIn, Instagram
- ✅ Agendamento automático de postagens
- ✅ Publicação automática
- ✅ Geração de hashtags
- ✅ Relatório de engajamento

### Sistema de Comentários
- ✅ Moderação automática com IA
- ✅ Detecção de spam
- ✅ Detecção de conteúdo ofensivo
- ✅ Detecção de duplicatas
- ✅ Respostas automáticas

### Analytics
- ✅ Rastreamento de page views
- ✅ Rastreamento de article views
- ✅ Rastreamento de compartilhamentos
- ✅ Rastreamento de comentários
- ✅ Rastreamento de buscas
- ✅ Relatórios de desempenho
- ✅ Artigos mais populares
- ✅ Fontes de tráfego
- ✅ Taxa de retenção

### Monetização
- ✅ Google AdSense
- ✅ Sistema de afiliados
- ✅ Rastreamento de impressões e cliques
- ✅ Cálculo de receita
- ✅ Cálculo de ROI
- ✅ Otimização de posições de anúncios

## 🛠️ Instalação

### Pré-requisitos
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Docker e Docker Compose (opcional)

### Quick Start

```bash
# 1. Clone o repositório
git clone <repository-url>
cd ai-tech-portal

# 2. Instale dependências (prisma generate roda automaticamente)
npm install

# 3. Configure variáveis de ambiente
cp .env.example .env
# Edite .env com suas configurações

# 4. Crie o banco de dados
npm run db:migrate

# 5. Seed do banco (categorias, admin, fontes RSS)
npm run db:seed

# 6. Inicie o servidor
npm run dev
```

Acesse `http://localhost:3000`

O administrador inicial é definido por `ADMIN_EMAIL`, `ADMIN_NAME` e `ADMIN_PASSWORD` no `.env`. Não existem credenciais padrão.

### Variáveis de Ambiente Obrigatórias

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | Connection string do PostgreSQL |
| `REDIS_URL` | Connection string do Redis |
| `NEXTAUTH_URL` | URL pública do site |
| `NEXTAUTH_SECRET` | Secret para JWT (32+ chars) |
| `OPENAI_API_KEY` | API key da OpenAI |

Veja `.env.example` para a lista completa.

## 🐳 Docker

### Desenvolvimento
```bash
docker-compose up -d
docker-compose exec app npx prisma migrate deploy
docker-compose exec app node prisma/seed.js
```

### Produção
```bash
docker compose -f docker-compose.prod.yml up -d
docker compose -f docker-compose.prod.yml exec app npx prisma migrate deploy
docker compose -f docker-compose.prod.yml exec app node prisma/seed.js
```

### Serviços Docker
- **app**: Aplicação Next.js
- **postgres**: Banco de dados PostgreSQL 15
- **redis**: Cache Redis 7
- **nginx**: Reverse proxy / SSL termination

## 📁 Estrutura do Projeto

```
ai-tech-portal/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── admin/             # Painel administrativo
│   │   ├── api/               # API Routes
│   │   ├── auth/              # Autenticação
│   │   ├── tools/             # Ferramentas online
│   │   └── layout.tsx         # Layout principal
│   ├── components/            # Componentes React
│   │   ├── admin/             # Componentes admin
│   │   ├── auth/              # Componentes auth
│   │   ├── layout/            # Componentes layout
│   │   ├── providers/         # Providers (Theme, etc)
│   │   └── ui/                # Componentes UI base
│   ├── lib/                   # Utilitários e serviços
│   ├── services/              # Serviços de negócio
│   │   ├── content-collector.ts  # Coleta RSS
│   │   ├── content-orchestrator.ts # Orquestrador
│   │   ├── content-quality.ts    # Filtro de qualidade
│   │   └── social-media.ts       # Redes sociais
│   ├── hooks/                 # React hooks
│   ├── types/                 # TypeScript types
│   └── __tests__/             # Testes
├── prisma/
│   ├── schema.prisma          # Schema do banco
│   └── seed.js                # Script de seed
├── public/                    # Arquivos estáticos
├── Dockerfile                 # Docker image
├── docker-compose.yml         # Docker dev
├── docker-compose.prod.yml    # Docker prod
├── vercel.json                # Vercel deploy config
├── nginx.conf
└── package.json
```

## 🧪 Testes

Execute os testes:
```bash
npm test
```

Execute os testes com coverage:
```bash
npm test -- --coverage
```

## 📊 Scripts Disponíveis

| Script | Descrição |
|--------|----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build para produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type checking |
| `npm run db:migrate` | Aplicar migrations versionadas no banco |
| `npm run db:generate` | Gerar Prisma Client |
| `npm run db:studio` | Abrir Prisma Studio |
| `npm run db:seed` | Seed do banco (categorias, admin, fontes) |
| `npm run admin:setup` | Criar usuário admin personalizado |

## 🚀 Deploy

### Vercel (Recomendado)

1. Crie conta em: https://vercel.com
2. Importe o repositório
3. Configure variáveis de ambiente (veja `.env.example`)
4. Deploy!

Para instruções detalhadas, veja `DEPLOY.md`.

### Docker Self-Hosted

```bash
docker compose -f docker-compose.prod.yml up -d
```

## 🏢 Arquitetura

```
┌─────────────────────────────────────────────┐
│              Next.js App Router              │
├──────────────┬──────────────┬────────────────┤
│   Páginas    │  Components  │     APIs       │
│  (SSG/ISR)   │  (UI/Admin)  │  (REST/NextAuth)│
├──────────────┼──────────────┼────────────────┤
│   Services   │     Lib      │    Hooks       │
│  (Orchestr.) │  (Auth/SEO)  │  (useAuth)     │
├──────────────┴──────────────┴────────────────┤
│         Prisma ORM  │  Redis Cache           │
├────────────────────┼────────────────────────┤
│   PostgreSQL 15    │    Redis 7              │
└────────────────────┴────────────────────────┘
```

## 🔐 Segurança

- Senhas hasheadas com bcrypt (12 rounds)
- Sessões JWT com NextAuth.js
- Proteção de rotas por middleware (role-based)
- Validação de dados com Zod
- APIs sensíveis protegidas por autenticação
- Headers de segurança (X-Frame-Options, XSS-Protection, etc)
- `poweredByHeader: false` no Next.js
- Moderação automática de comentários com IA
- API key authentication para cron/webhooks

## 📈 Performance

- Cache com Redis
- Otimização de imagens com sharp
- Geração estática com Next.js
- CDN recomendado para produção
- Lazy loading de componentes

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT.

## 👤 Autor

AI Tech Portal Team

## 🙏 Agradecimentos

- Next.js
- Prisma
- OpenAI
- Radix UI
- Lucide Icons

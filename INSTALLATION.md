# Guia de Instalação - AI Tech Portal

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** 18 ou superior
- **PostgreSQL** 14 ou superior
- **Redis** 6 ou superior
- **Docker** e **Docker Compose** (opcional, mas recomendado)
- **Git**

## Instalação Local

### 1. Clone o Repositório

```bash
git clone <repository-url>
cd ai-tech-portal
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Configure o Banco de Dados PostgreSQL

#### Opção A: PostgreSQL Local

1. Instale PostgreSQL no seu sistema
2. Crie um banco de dados:
```sql
CREATE DATABASE ai_tech_portal;
```

3. Configure a string de conexão no arquivo `.env`

#### Opção B: Docker (Recomendado)

```bash
docker-compose up -d postgres redis
```

### 4. Configure as Variáveis de Ambiente

1. Copie o arquivo de exemplo:
```bash
cp .env.example .env
```

2. Edite o arquivo `.env` com suas configurações:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ai_tech_portal?schema=public"

# Redis
REDIS_URL="redis://localhost:6379"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# OAuth Providers (opcional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"

# OpenAI API (obrigatório para funcionalidades de IA)
OPENAI_API_KEY="your-openai-api-key"

# Google Analytics (opcional)
GOOGLE_ANALYTICS_ID="your-ga-id"

# Microsoft Clarity (opcional)
CLARITY_ID="your-clarity-id"

# Social Media APIs (opcional)
TWITTER_API_KEY="your-twitter-api-key"
TWITTER_API_SECRET="your-twitter-api-secret"
TWITTER_ACCESS_TOKEN="your-twitter-access-token"
TWITTER_ACCESS_SECRET="your-twitter-access-secret"

FACEBOOK_APP_ID="your-facebook-app-id"
FACEBOOK_APP_SECRET="your-facebook-app-secret"
FACEBOOK_ACCESS_TOKEN="your-facebook-access-token"

LINKEDIN_CLIENT_ID="your-linkedin-client-id"
LINKEDIN_CLIENT_SECRET="your-linkedin-client-secret"
LINKEDIN_ACCESS_TOKEN="your-linkedin-access-token"

INSTAGRAM_ACCESS_TOKEN="your-instagram-access-token"

# AdSense (opcional)
ADSENSE_PUBLISHER_ID="your-adsense-publisher-id"
```

### 5. Configure o Prisma

```bash
npx prisma generate
npx prisma migrate deploy
```

### 6. Execute em Modo de Desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:3000`

## Instalação com Docker

### 1. Clone o Repositório

```bash
git clone <repository-url>
cd ai-tech-portal
```

### 2. Configure o Arquivo .env

Crie o arquivo `.env` com as mesmas configurações da instalação local.

### 3. Inicie os Serviços

```bash
docker-compose up -d
```

Isso iniciará:
- PostgreSQL (porta 5432)
- Redis (porta 6379)
- Aplicação Next.js (porta 3000)
- Nginx (porta 80)

### 4. Execute as Migrações

```bash
docker-compose exec app npx prisma migrate deploy
```

### 5. Acesse a Aplicação

Acesse `http://localhost` ou `http://localhost:3000`

## Configuração de OAuth Providers

### Google OAuth

1. Acesse [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto
3. Habilite Google+ API
4. Crie credenciais OAuth 2.0
5. Adicione `http://localhost:3000` como Authorized Redirect URI
6. Copie Client ID e Client Secret para o `.env`

### GitHub OAuth

1. Acesse [GitHub Developer Settings](https://github.com/settings/developers)
2. Crie um novo OAuth App
3. Configure Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Copie Client ID e Client Secret para o `.env`

## Configuração do OpenAI API

1. Acesse [OpenAI Platform](https://platform.openai.com/)
2. Crie uma conta
3. Gere uma API Key
4. Copie a API Key para o `.env` como `OPENAI_API_KEY`

## Configuração do AdSense

1. Acesse [Google AdSense](https://www.google.com/adsense/)
2. Crie uma conta
3. Adicione seu site
4. Copie o Publisher ID para o `.env` como `ADSENSE_PUBLISHER_ID`

## Solução de Problemas

### Erro de Conexão com PostgreSQL

Verifique se o PostgreSQL está rodando:
```bash
# Linux/Mac
sudo systemctl status postgresql

# Windows
# Verifique o serviço PostgreSQL no Services
```

### Erro de Conexão com Redis

Verifique se o Redis está rodando:
```bash
redis-cli ping
```

### Erro: "Cannot find module"

Execute:
```bash
npm install
```

### Erro: "Prisma Client not generated"

Execute:
```bash
npx prisma generate
```

### Erro de Build

Limpe o cache do Next.js:
```bash
rm -rf .next
npm run build
```

## Deploy em Produção

### Vercel

1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente no painel do Vercel
3. Deploy automático ao fazer push

### Docker

1. Build da imagem:
```bash
docker build -t ai-tech-portal .
```

2. Execute o container:
```bash
docker run -p 3000:3000 --env-file .env ai-tech-portal
```

## Próximos Passos

1. Crie uma conta de administrador no banco de dados
2. Configure os providers OAuth (opcional)
3. Adicione fontes RSS para coleta de conteúdo
4. Configure o cron job para coleta automática
5. Configure o Google Analytics (opcional)
6. Configure o AdSense (opcional)

## Suporte

Para problemas ou dúvidas, abra uma issue no repositório.

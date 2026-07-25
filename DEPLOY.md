# 🚀 AI Tech Portal - Guia de Deploy para Produção

Este guia contém todas as instruções necessárias para colocar o AI Tech Portal em produção na Vercel.

---

## ✅ Status do Projeto

**Build:** ✅ Sucesso  
**Lint:** ✅ Apenas 3 warnings não-críticos (img vs Image)  
**Prisma Client:** ✅ Gerado com sucesso  
**Páginas:** ✅ 39 rotas estáticas + 9 APIs dinâmicas  

---

## 📋 Pré-requisitos

Antes de iniciar o deploy, você precisa criar contas nos seguintes serviços:

### 1. Banco de Dados PostgreSQL (OBRIGATÓRIO)

Escolha uma opção:

**Opção A: Neon (Recomendado - Gratuito)**
- Acesse: https://neon.tech
- Crie uma conta gratuita
- Crie um novo projeto
- Copie a connection string (postgresql://...)

**Opção B: Supabase (Gratuito)**
- Acesse: https://supabase.com
- Crie uma conta gratuita
- Crie um novo projeto
- Vá em Settings > Database > Connection string
- Copie a connection string (Transaction mode)

**Opção C: Railway (Gratuito com limites)**
- Acesse: https://railway.app
- Crie uma conta
- Adicione um PostgreSQL
- Copie a DATABASE_URL

### 2. Redis (OBRIGATÓRIO)

Escolha uma opção:

**Opção A: Upstash (Recomendado - Gratuito)**
- Acesse: https://upstash.com
- Crie uma conta gratuita
- Crie um novo Redis database
- Copie a REST URL ou connection string

**Opção B: Redis Cloud (Gratuito)**
- Acesse: https://redis.com/try-free
- Crie uma conta gratuita
- Crie um subscription
- Copie a connection string

**Opção C: Railway (Mesmo do PostgreSQL)**
- Use o mesmo Railway do PostgreSQL
- Adicione um Redis
- Copie a REDIS_URL

### 3. OpenAI API (OBRIGATÓRIO para geração de artigos)

- Acesse: https://platform.openai.com/api-keys
- Crie uma conta ou faça login
- Crie uma nova API key
- Copie a key (começa com sk-...)
- ⚠️ **IMPORTANTE:** Adicione créditos à sua conta (mínimo $5)

### 4. Vercel (OBRIGATÓRIO para deploy)

- Acesse: https://vercel.com
- Crie uma conta gratuita (pode usar GitHub)
- Instale a Vercel CLI: `npm i -g vercel`

### 5. Autenticação OAuth (OPCIONAL)

**Google OAuth:**
- Acesse: https://console.cloud.google.com/apis/credentials
- Crie um projeto
- Crie OAuth 2.0 Client ID
- Adicione URL: `https://seu-dominio.vercel.app/api/auth/callback/google`
- Copie Client ID e Client Secret

**GitHub OAuth:**
- Acesse: https://github.com/settings/developers
- Crie um novo OAuth App
- Authorization callback URL: `https://seu-dominio.vercel.app/api/auth/callback/github`
- Copie Client ID e Client Secret

---

## 🔧 Passo a Passo do Deploy

### Passo 1: Configurar Variáveis de Ambiente na Vercel

1. No dashboard da Vercel, crie um novo projeto
2. Importe o repositório do GitHub (ou faça upload direto)
3. Antes de fazer deploy, vá em **Settings > Environment Variables**
4. Adicione TODAS as variáveis abaixo:

```bash
# OBRIGATÓRIAS
DATABASE_URL="postgresql://user:password@host:5432/dbname?schema=public"
REDIS_URL="redis://default:password@host:port"
NEXTAUTH_URL="https://seu-dominio.vercel.app"
NEXTAUTH_SECRET="gere-uma-senha-segura-aqui"
OPENAI_API_KEY="sk-sua-chave-openai"

# OPCIONAIS (deixe vazio se não usar)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
GOOGLE_ANALYTICS_ID=""
CLARITY_ID=""
TWITTER_API_KEY=""
TWITTER_API_SECRET=""
TWITTER_ACCESS_TOKEN=""
TWITTER_ACCESS_SECRET=""
FACEBOOK_APP_ID=""
FACEBOOK_APP_SECRET=""
LINKEDIN_CLIENT_ID=""
LINKEDIN_CLIENT_SECRET=""
INSTAGRAM_ACCESS_TOKEN=""
ADSENSE_PUBLISHER_ID=""
```

**Para gerar NEXTAUTH_SECRET:**
```bash
# No terminal (Linux/Mac):
openssl rand -base64 32

# Ou use um gerador online:
https://generate-secret.vercel.app/32
```

### Passo 2: Inicializar o Banco de Dados

Após configurar DATABASE_URL na Vercel, você precisa criar as tabelas.

**Opção A: Usando Vercel CLI (Recomendado)**
```bash
# Instale Vercel CLI
npm i -g vercel

# Faça login
vercel login

# Link o projeto
vercel link

# Aplique migrations no ambiente da Vercel
npx vercel env pull .env.production
DATABASE_URL=$(cat .env.production | grep DATABASE_URL | cut -d '=' -f2-) npx prisma migrate deploy
```

**Opção B: Usando SQL direto (Neon/Supabase)**
```bash
# As migrations versionadas em prisma/migrations são a fonte de verdade.

# Execute o SQL no console do seu provedor de banco
# (copie o conteúdo de init.sql e cole no SQL editor)
```

**Opção C: Usando Prisma Studio localmente**
```bash
# Configure .env com DATABASE_URL da produção
npx prisma migrate deploy
npx prisma studio  # Para visualizar os dados
```

### Passo 3: Deploy na Vercel

**Via Vercel Dashboard:**
1. Clique em "Deploy" no dashboard da Vercel
2. Aguarde o build completar
3. O site estará disponível em: `https://seu-proominio.vercel.app`

**Via CLI:**
```bash
# Deploy de produção
vercel --prod

# Ou deploy de preview
vercel
```

### Passo 4: Verificar o Deploy

Após o deploy completar (~2-3 minutos):

1. Acesse: `https://seu-dominio.vercel.app`
2. Verifique se a homepage carrega
3. Teste o registro: `/auth/register`
4. Teste o login: `/auth/login`
5. Acesse o admin: `/admin`
6. Teste uma ferramenta: `/tools/prompt-generator`

---

## 🗄️ Configurando o Banco de Dados

### Após o primeiro deploy, crie o primeiro usuário admin:

**Opção 1: Via registro + SQL**
```sql
-- Registre-se normalmente via /auth/register
-- Depois execute no SQL editor do seu banco:
UPDATE "User" SET role = 'ADMIN' WHERE email = 'seu@email.com';
```

**Opção 2: Via Prisma Studio**
```bash
npx prisma studio
# Abra http://localhost:5555
# Vá em User > Edit o usuário > Mude role para ADMIN
```

### Adicionando Fontes RSS:

**Via Admin:**
1. Faça login como admin
2. Acesse: `/admin/sources`
3. Clique em "Nova Fonte"
4. Adicione URL e RSS URL

**Via API:**
```bash
curl -X POST https://seu-dominio.vercel.app/api/sources \
  -H "Content-Type: application/json" \
  -d '{
    "name": "TechCrunch",
    "url": "https://techcrunch.com",
    "rssUrl": "https://techcrunch.com/feed/"
  }'
```

**Via Script:**
```bash
node add-sources-example.js
```

### Executando a Primeira Coleta de Artigos:

**Via API:**
```bash
curl -X POST https://seu-dominio.vercel.app/api/content/collect
```

**Via código (uma vez):**
Crie um script `collect.js`:
```javascript
const { ContentScheduler } = require('./src/lib/content-scheduler')

async function main() {
  await ContentScheduler.runCollectionCycle()
}

main()
```

Execute:
```bash
node collect.js
```

---

## 🔐 Segurança

### Checklist de Segurança:

- [ ] NEXTAUTH_SECRET é uma string forte e única
- [ ] DATABASE_URL usa senha forte
- [ ] REDIS_URL usa senha (se disponível)
- [ ] OPENAI_API_KEY está protegida (não commitada)
- [ ] .env está no .gitignore
- [ ] OAuth callbacks configurados corretamente
- [ ] CORS configurado (se necessário)
- [ ] Rate limiting ativado (recomendado)

### Headers de Segurança Já Configurados:

✅ X-Content-Type-Options: nosniff  
✅ X-Frame-Options: DENY  
✅ X-XSS-Protection: 1; mode=block  
✅ Referrer-Policy: strict-origin-when-cross-origin  
✅ poweredByHeader: false  

---

## 📊 Monitoramento

### Verificando Logs na Vercel:

```bash
# Logs em tempo real
vercel logs

# Logs de uma função específica
vercel logs --output raw
```

### Verificando Banco de Dados:

```bash
# Via Prisma Studio
npx prisma studio

# Via SQL direto (Neon/Supabase)
# Use o SQL editor do provedor
```

### Verificando Redis:

```bash
# Via Upstash Console
# Acesse: https://console.upstash.com

# Via Redis CLI (se disponível)
redis-cli -u REDIS_URL
```

---

## 🔄 Atualizações

### Para fazer deploy de atualizações:

**Via Git (Recomendado):**
```bash
git add .
git commit -m "feat: sua atualização"
git push origin main

# A Vercel fará deploy automaticamente
```

**Via CLI:**
```bash
vercel --prod
```

---

## 🐛 Troubleshooting

### Problema: "Cannot find module '@prisma/client'"
**Solução:** O Prisma Client não foi gerado. Adicione no `vercel.json`:
```json
{
  "buildCommand": "npx prisma generate && npm run build"
}
```

### Problema: "Environment variable not found: DATABASE_URL"
**Solução:** Verifique se a variável está configurada em Vercel > Settings > Environment Variables

### Problema: Build falha com erro de tipo
**Solução:** Execute localmente e corrija:
```bash
npm run build
```

### Problema: Artigos não são gerados
**Solução:** 
1. Verifique se OPENAI_API_KEY está configurada
2. Verifique se há créditos na conta OpenAI
3. Verifique logs: `vercel logs`
4. Teste a API manualmente: `curl -X POST https://seu-dominio.vercel.app/api/content/generate`

### Problema: Redis connection failed
**Solução:** 
1. Verifique REDIS_URL
2. Verifique se o Redis está acessível (firewall)
3. Teste conexão: `redis-cli -u REDIS_URL ping`

### Problema: Autenticação não funciona
**Solução:**
1. Verifique NEXTAUTH_URL (deve ser https://seu-dominio.vercel.app)
2. Verifique NEXTAUTH_SECRET (deve ser a mesma em todos os ambientes)
3. Verifique OAuth callbacks (devem apontar para produção)

---

## 📝 Variáveis de Ambiente - Referência Completa

### Obrigatórias:

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `DATABASE_URL` | Connection string do PostgreSQL | `postgresql://user:pass@host:5432/db` |
| `REDIS_URL` | Connection string do Redis | `redis://default:pass@host:port` |
| `NEXTAUTH_URL` | URL pública do site | `https://seu-dominio.vercel.app` |
| `NEXTAUTH_SECRET` | Secret para JWT (32+ chars) | `openssl rand -base64 32` |
| `OPENAI_API_KEY` | API key da OpenAI | `sk-...` |

### Opcionais (Autenticação):

| Variável | Descrição |
|----------|-----------|
| `GOOGLE_CLIENT_ID` | OAuth Google |
| `GOOGLE_CLIENT_SECRET` | OAuth Google |
| `GITHUB_CLIENT_ID` | OAuth GitHub |
| `GITHUB_CLIENT_SECRET` | OAuth GitHub |

### Opcionais (Analytics):

| Variável | Descrição |
|----------|-----------|
| `GOOGLE_ANALYTICS_ID` | GA4 Measurement ID |
| `CLARITY_ID` | Microsoft Clarity Project ID |

### Opcionais (Social Media):

| Variável | Descrição |
|----------|-----------|
| `TWITTER_API_KEY` | Twitter API |
| `TWITTER_API_SECRET` | Twitter API |
| `TWITTER_ACCESS_TOKEN` | Twitter API |
| `TWITTER_ACCESS_SECRET` | Twitter API |
| `FACEBOOK_APP_ID` | Facebook API |
| `FACEBOOK_APP_SECRET` | Facebook API |
| `LINKEDIN_CLIENT_ID` | LinkedIn API |
| `LINKEDIN_CLIENT_SECRET` | LinkedIn API |
| `INSTAGRAM_ACCESS_TOKEN` | Instagram API |

### Opcionais (Monetização):

| Variável | Descrição |
|----------|-----------|
| `ADSENSE_PUBLISHER_ID` | Google AdSense |

---

## ✅ Checklist Final de Deploy

- [ ] Conta no Neon/Supabase/Railway criada
- [ ] DATABASE_URL configurada na Vercel
- [ ] REDIS_URL configurada na Vercel
- [ ] NEXTAUTH_SECRET gerada (32+ chars)
- [ ] NEXTAUTH_URL configurada (https://)
- [ ] OPENAI_API_KEY configurada
- [ ] Banco de dados inicializado (prisma migrate deploy)
- [ ] Primeiro usuário admin criado
- [ ] Fontes RSS adicionadas
- [ ] Deploy realizado na Vercel
- [ ] Homepage carrega corretamente
- [ ] Login funciona
- [ ] Admin acessível
- [ ] Artigos podem ser gerados
- [ ] Logs verificados (sem erros)

---

## 🎯 Próximos Passos Após o Deploy

1. **Configurar domínio personalizado** (opcional)
   - Vercel > Settings > Domains
   - Adicione seu domínio
   - Configure DNS conforme instruções da Vercel

2. **Configurar OAuth** (opcional)
   - Google: https://console.cloud.google.com
   - GitHub: https://github.com/settings/developers
   - Atualize callbacks para produção

3. **Adicionar fontes RSS**
   - Via admin: `/admin/sources`
   - Ou via script: `node add-sources-example.js`

4. **Executar primeira coleta**
   - Via API: `POST /api/content/collect`
   - Ou aguarde coleta automática (se configurada)

5. **Configurar monitoramento**
   - Google Analytics
   - Microsoft Clarity
   - Vercel Analytics (built-in)

6. **Otimizar SEO**
   - Submeta sitemap para Google: https://search.google.com/search-console
   - Submeta sitemap para Bing: https://www.bing.com/webmasters

7. **Configurar backups**
   - Neon: Backups automáticos (gratuito)
   - Supabase: Backups automáticos (pago)
   - Ou configure pg_dump manual

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique logs: `vercel logs`
2. Verifique variáveis de ambiente na Vercel
3. Teste localmente: `npm run dev`
4. Verifique documentação:
   - Next.js: https://nextjs.org/docs
   - Prisma: https://www.prisma.io/docs
   - Vercel: https://vercel.com/docs

---

## 🎉 Parabéns!

Seu AI Tech Portal está pronto para produção!

**Funcionalidades ativas:**
- ✅ Geração automática de artigos via IA
- ✅ Filtro de qualidade (9 dimensões)
- ✅ SEO completo (meta, OpenGraph, JSON-LD)
- ✅ Sitemap e RSS
- ✅ Admin dashboard completo
- ✅ Autenticação (credentials + OAuth)
- ✅ 7 ferramentas de IA
- ✅ Caching com Redis
- ✅ Banco de dados PostgreSQL

**Boa sorte com o lançamento! 🚀**

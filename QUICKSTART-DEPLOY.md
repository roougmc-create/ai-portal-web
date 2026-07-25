# 🚀 Quick Start - Deploy Pessoal (dizzritimia)

Este guia é personalizado para você colocar o AI Tech Portal no ar rapidamente.

---

## ⚡ Deploy em 15 Minutos

### Passo 1: Criar Contas (5 minutos)

**1. Neon (PostgreSQL Gratuito):**
- Acesse: https://neon.tech
- Clique "Sign Up" → Use sua conta GitHub ou email
- Clique "New Project" → Nome: `ai-tech-portal`
- Copie a connection string (algo como: `postgresql://username:password@ep-xxx.sa-east-1.aws.neon.tech/neondb`)

**2. Upstash (Redis Gratuito):**
- Acesse: https://upstash.com
- Clique "Sign Up" → Use sua conta GitHub ou email
- Clique "Create Database" → Nome: `ai-tech-portal-redis`
- Selecione região mais próxima (ex: São Paulo)
- Copie a connection string (algo como: `rediss://default:password@xxx.upstash.io:6379`)

**3. OpenAI API:**
- Acesse: https://platform.openai.com/api-keys
- Faça login ou crie conta
- Clique "Create new secret key" → Nome: `ai-tech-portal`
- Copie a key (começa com `sk-...`)
- **IMPORTANTE:** Adicione $5 de crédito em Billing

**4. Vercel:**
- Acesse: https://vercel.com
- Clique "Sign Up" → Use sua conta GitHub

---

### Passo 2: Deploy na Vercel (3 minutos)

**Opção A: Via GitHub (Recomendado)**

1. Crie um repositório no GitHub:
```bash
# No terminal, na pasta do projeto:
git init
git add .
git commit -m "Initial commit: AI Tech Portal"
git remote add origin https://github.com/seu-usuario/ai-tech-portal.git
git push -u origin main
```

2. Na Vercel:
   - Clique "Add New Project"
   - Importe o repositório do GitHub
   - **ANTES de clicar Deploy:** Configure as variáveis (Passo 3)

**Opção B: Upload Direto**

1. Na Vercel, clique "Add New Project"
2. Clique "Import Third-Party Git Repository"
3. Ou use Vercel CLI:
```bash
npm i -g vercel
vercel login
vercel --prod
```

---

### Passo 3: Configurar Variáveis de Ambiente (3 minutos)

Na Vercel, vá em **Settings → Environment Variables** e adicione:

```bash
# OBRIGATÓRIAS (copie os valores que você obteve no Passo 1):
DATABASE_URL="postgresql://username:password@host.neon.tech/neondb"
REDIS_URL="rediss://default:password@xxx.upstash.io:6379"
NEXTAUTH_URL="https://seu-projeto.vercel.app"
NEXTAUTH_SECRET="cole-uma-senha-segura-aqui"
OPENAI_API_KEY="sk-..."

# OPCIONAIS (deixe vazio por enquanto):
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""
```

**Para gerar NEXTAUTH_SECRET:**
```bash
# No terminal Linux/Mac:
openssl rand -base64 32

# Ou use este gerador online:
https://generate-secret.vercel.app/32
```

---

### Passo 4: Fazer Deploy (2 minutos)

1. Na Vercel, clique **"Deploy"**
2. Aguarde o build completar (~2-3 minutos)
3. Copie a URL do site (algo como: `https://ai-tech-portal-xxx.vercel.app`)
4. **Atualize NEXTAUTH_URL** nas variáveis de ambiente com essa URL

---

### Passo 5: Inicializar Banco de Dados (3 minutos)

**Instale Vercel CLI se ainda não instalou:**
```bash
npm install -g vercel
```

**Configure o projeto:**
```bash
# Faça login na Vercel
vercel login

# Link o projeto local com o projeto na Vercel
vercel link

# Baixe as variáveis de ambiente da produção
vercel env pull .env.production
```

**Inicialize o banco:**
```bash
# Windows (PowerShell):
$env:DATABASE_URL = (Get-Content .env.production | Select-String "DATABASE_URL").ToString().Split("=")[1].Trim('"')
npx prisma migrate deploy

# Linux/Mac:
source .env.production
npx prisma migrate deploy
```

---

### Passo 6: Criar Seu Usuário Admin (1 minuto)

```bash
node setup-admin.js
```

O script irá:
- Criar um admin com seu email: `rogerluizpontesdossantos@gmail.com`
- Gerar uma senha temporária segura
- Mostrar a senha no terminal

**IMPORTANTE:** Anote a senha temporária!

---

### Passo 7: Primeiro Login (2 minutos)

1. Acesse: `https://seu-projeto.vercel.app/auth/login`
2. Faça login com:
   - Email: `rogerluizpontesdossantos@gmail.com`
   - Senha: (a senha temporária gerada no passo anterior)

3. **ALTERE A SENHA IMEDIATAMENTE** após o primeiro login

---

## ✅ Teste Rápido

### 1. Verifique o Admin
- Acesse: `https://seu-projeto.vercel.app/admin`
- Você deve ver o dashboard admin

### 2. Adicione uma Fonte RSS
- Vá em `/admin/sources`
- Clique "Nova Fonte"
- Adicione:
  - Nome: `TechCrunch`
  - URL: `https://techcrunch.com`
  - RSS URL: `https://techcrunch.com/feed/`

### 3. Gere um Artigo
- Use a API:
```bash
curl -X POST https://seu-projeto.vercel.app/api/content/collect
```

- Ou acesse: `/admin/articles` e clique em coletar

---

## 🎯 Configurando Domínio Personalizado (Opcional)

Se você tem um domínio próprio (ex: `aitechportal.com.br`):

1. Na Vercel, vá em **Settings → Domains**
2. Clique **"Add"**
3. Digite seu domínio
4. Configure os DNS conforme instruções da Vercel:
   - Tipo: `A` ou `CNAME`
   - Valor: (fornecido pela Vercel)
5. Aguarde propagação DNS (5-30 minutos)

---

## 🔧 Comandos Úteis

### Ver Logs em Tempo Real
```bash
vercel logs
```

### Abrir Prisma Studio (ver banco de dados)
```bash
npx prisma studio
```

### Executar Coleta de Artigos
```bash
curl -X POST https://seu-projeto.vercel.app/api/content/collect
```

### Ver Artigos no Banco
```bash
npx prisma studio
# Abra http://localhost:5555
# Vá em "Article"
```

---

## 📊 Seus Dados

**Email de Admin:** `rogerluizpontesdossantos@gmail.com`  
**Username:** `dizzritimia`  
**Role:** `ADMIN` (será configurado automaticamente)

---

## ⚠️ Checklist de Segurança

- [ ] Senha temporária alterada após primeiro login
- [ ] NEXTAUTH_SECRET é uma string forte (32+ chars)
- [ ] OPENAI_API_KEY não está compartilhada
- [ ] .env está no .gitignore (já configurado)
- [ ] setup-admin.js está no .gitignore (já configurado)

---

## 🆘 Problemas Comuns

### "Cannot find module '@prisma/client'"
```bash
npx prisma generate
```

### "Environment variable not found: DATABASE_URL"
Verifique se a variável está configurada em Vercel → Settings → Environment Variables

### "Build failed"
Execute localmente para ver o erro:
```bash
npm run build
```

### Artigos não são gerados
1. Verifique se OPENAI_API_KEY está configurada
2. Verifique se há créditos na conta OpenAI
3. Veja logs: `vercel logs`

### Redis connection failed
1. Verifique REDIS_URL
2. Verifique se o Upstash está online
3. Teste conexão: `redis-cli -u REDIS_URL ping`

---

## 📞 Suporte

Se encontrar problemas:
1. Leia o `DEPLOY.md` completo
2. Verifique logs: `vercel logs`
3. Teste localmente: `npm run dev`

---

## 🎉 Parabéns!

Seu AI Tech Portal está no ar!

**URL:** `https://seu-projeto.vercel.app`  
**Admin:** `https://seu-projeto.vercel.app/admin`  
**Login:** `https://seu-projeto.vercel.app/auth/login`

**Próximos passos:**
1. Adicione mais fontes RSS
2. Configure OAuth (Google/GitHub) se quiser
3. Personalize o site
4. Compartilhe com o mundo! 🚀

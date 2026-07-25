# Quick Start - AI Tech Portal

## 🚀 Como começar a gerar posts com filtro de qualidade

### 1. Configurar variáveis de ambiente

Edite o arquivo `.env` e adicione sua **OPENAI_API_KEY** (obrigatório):

```env
OPENAI_API_KEY="sk-your-openai-api-key-here"
```

Outras variáveis já estão configuradas com valores padrão para desenvolvimento.

### 2. Instalar dependências e configurar banco

Execute o script de setup:

```bash
setup.bat
```

Ou manualmente:

```bash
npm install
npx prisma generate
npx prisma migrate deploy
```

### 3. Adicionar fontes RSS

Use a API para adicionar fontes RSS:

```bash
curl -X POST http://localhost:3000/api/sources \
  -H "Content-Type: application/json" \
  -d '{
    "name": "TechCrunch",
    "url": "https://techcrunch.com",
    "rssUrl": "https://techcrunch.com/feed/",
    "credibility": 0.9,
    "popularity": 0.95
  }'
```

Veja exemplos em `add-sources-example.js`.

### 4. Iniciar o servidor

```bash
npm run dev
```

### 5. Gerar artigos com filtro de qualidade

```bash
curl -X POST http://localhost:3000/api/content/generate \
  -H "Content-Type: application/json" \
  -d '{
    "minQualityScore": 70,
    "autoPublish": false,
    "maxArticlesPerRun": 5,
    "categories": ["IA", "Tecnologia", "Programação", "Inovação"]
  }'
```

## 📊 Parâmetros de configuração

- **minQualityScore**: Score mínimo de qualidade (0-100). Artigos abaixo são rejeitados. Padrão: 70
- **autoPublish**: Publica automaticamente artigos de alta qualidade. Padrão: false
- **maxArticlesPerRun**: Máximo de artigos por execução. Padrão: 5
- **categories**: Categorias para os artigos gerados. Padrão: ["IA", "Tecnologia", "Programação", "Inovação"]

## 🎯 Fluxo do sistema

1. **Coleta**: Busca conteúdo de fontes RSS ativas
2. **Deduplicação**: Remove conteúdo duplicado
3. **Geração**: Cria artigos originais usando IA (GPT-4)
4. **Avaliação de qualidade**: Analisa 9 critérios (clareza, organização, gramática, originalidade, legibilidade, profundidade, utilidade, SEO, precisão)
5. **Filtro**: Rejeita artigos com score abaixo do threshold
6. **Publicação**: Salva no banco com status apropriado (DRAFT, PENDING_REVIEW, ou PUBLISHED)

## 🔧 API Endpoints

### POST /api/content/generate
Inicia a geração de artigos

### GET /api/sources
Lista todas as fontes RSS

### POST /api/sources
Adiciona nova fonte RSS

## 📝 Próximos passos

Após configurar e testar, você pode:
- Acessar o painel admin em `http://localhost:3000/admin`
- Configurar agendamento automático
- Integrar com redes sociais
- Configurar sistema de monetização

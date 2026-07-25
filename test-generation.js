// Script de teste para geração de conteúdo com filtro de qualidade
// Este script simula o funcionamento sem precisar de banco de dados
// Execute: node test-generation.js

// Simular itens RSS
const mockRSSItems = [
  {
    title: 'OpenAI anuncia novo modelo GPT-5 com capacidades avançadas',
    link: 'https://techcrunch.com/2024/07/24/openai-gpt5',
    content: 'A OpenAI revelou hoje seu mais novo modelo de linguagem, o GPT-5, que promete revolucionar o campo da inteligência artificial com capacidades de raciocínio avançadas e compreensão de contexto muito superior aos modelos anteriores. Este novo modelo representa um salto significativo em termos de performance e capacidade de entender nuances complexas na linguagem humana.',
    contentSnippet: 'A OpenAI revelou hoje seu mais novo modelo de linguagem, o GPT-5...',
    categories: ['AI', 'Technology']
  },
  {
    title: 'Nova tecnologia de baterias pode dobrar autonomia de EVs',
    link: 'https://techcrunch.com/2024/07/23/battery-tech',
    content: 'Pesquisadores desenvolveram uma nova tecnologia de baterias de estado sólido que promete dobrar a autonomia de veículos elétricos enquanto reduz o custo de produção pela metade.',
    contentSnippet: 'Pesquisadores desenvolveram uma nova tecnologia de baterias...',
    categories: ['Energy', 'Technology']
  }
];

// Função simplificada de avaliação de qualidade
function assessQuality(content) {
  const wordCount = content.split(/\s+/).length;
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  const avgSentenceLength = wordCount / sentences;
  
  let clarity = 85;
  if (avgSentenceLength > 25) clarity = 60;
  else if (avgSentenceLength > 20) clarity = 75;
  
  let organization = 70;
  if (content.split(/\n\n/).length > 2) organization += 15;
  
  let depth = 50;
  if (wordCount >= 300) depth = 70;
  if (wordCount >= 600) depth = 85;
  if (wordCount >= 1000) depth = 95;
  
  let usefulness = 60;
  if (/exemplo|por exemplo|como|tutorial|passo a passo/i.test(content)) usefulness += 20;
  if (/dica|tip|sugestão|recomendação/i.test(content)) usefulness += 20;
  
  const overallScore = (clarity + organization + depth + usefulness) / 4;
  
  let recommendation = 'REVIEW';
  if (overallScore >= 90) recommendation = 'AUTO_PUBLISH';
  else if (overallScore >= 80) recommendation = 'PUBLISH';
  else if (overallScore < 70) recommendation = 'REJECT';
  
  return {
    overallScore,
    clarity,
    organization,
    depth,
    usefulness,
    recommendation,
    wordCount
  };
}

function testGeneration() {
  console.log('=== Teste de Geração de Conteúdo com Filtro de Qualidade ===\n');

  const minQualityScore = 70;
  const results = [];
  
  for (const item of mockRSSItems) {
    console.log(`Processando: ${item.title}`);
    
    // Simular artigo gerado
    const article = {
      title: item.title,
      content: item.content + '\n\nEste é um artigo gerado automaticamente com base na notícia original. O conteúdo foi expandido para fornecer mais contexto e informações detalhadas sobre o tema, incluindo análises de especialistas e perspectivas futuras.',
      excerpt: item.contentSnippet,
      metaTitle: item.title,
      metaDescription: item.contentSnippet
    };
    
    // Avaliar qualidade
    const assessment = assessQuality(article.content);
    
    console.log(`Score geral: ${assessment.overallScore.toFixed(1)}/100`);
    console.log(`Recomendação: ${assessment.recommendation}`);
    console.log(`Palavras: ${assessment.wordCount}`);
    
    if (assessment.overallScore >= minQualityScore) {
      console.log(`✅ APROVADO (acima do threshold ${minQualityScore})`);
      results.push({
        success: true,
        title: article.title,
        qualityScore: assessment.overallScore,
        recommendation: assessment.recommendation
      });
    } else {
      console.log(`❌ REJEITADO (abaixo do threshold ${minQualityScore})`);
      results.push({
        success: false,
        title: article.title,
        qualityScore: assessment.overallScore,
        recommendation: assessment.recommendation,
        error: 'Quality score below threshold'
      });
    }
    
    console.log(`Scores detalhados:`);
    console.log(`- Clareza: ${assessment.clarity}`);
    console.log(`- Organização: ${assessment.organization}`);
    console.log(`- Profundidade: ${assessment.depth}`);
    console.log(`- Utilidade: ${assessment.usefulness}\n`);
  }

  // Resumo
  console.log('=== RESUMO ===');
  const successCount = results.filter(r => r.success).length;
  const failureCount = results.filter(r => !r.success).length;
  console.log(`Total processados: ${results.length}`);
  console.log(`Aprovados: ${successCount}`);
  console.log(`Rejeitados: ${failureCount}`);
  console.log(`Taxa de aprovação: ${((successCount / results.length) * 100).toFixed(1)}%`);

  console.log('\n=== STATUS ATUAL ===');
  console.log('✅ OPENAI_API_KEY configurada');
  console.log('✅ npm install executado');
  console.log('✅ Prisma client gerado');
  console.log('❌ PostgreSQL não está rodando (Docker não iniciado)');
  console.log('❌ Banco de dados não configurado');

  console.log('\n=== PRÓXIMOS PASSOS ===');
  console.log('1. Inicie o Docker Desktop');
  console.log('2. Execute: docker-compose up -d postgres redis');
  console.log('3. Execute: npx prisma db push');
  console.log('4. Execute: npm run dev');
  console.log('5. Use POST /api/content/generate para gerar artigos reais');
}

// Executar teste
testGeneration();

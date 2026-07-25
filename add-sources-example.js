// Exemplo de como adicionar fontes RSS
// Execute: node add-sources-example.js

const sources = [
  {
    name: 'TechCrunch',
    url: 'https://techcrunch.com',
    rssUrl: 'https://techcrunch.com/feed/',
    credibility: 0.9,
    popularity: 0.95
  },
  {
    name: 'The Verge',
    url: 'https://www.theverge.com',
    rssUrl: 'https://www.theverge.com/rss/index.xml',
    credibility: 0.85,
    popularity: 0.9
  },
  {
    name: 'Ars Technica',
    url: 'https://arstechnica.com',
    rssUrl: 'https://feeds.arstechnica.com/arstechnica/index',
    credibility: 0.9,
    popularity: 0.85
  },
  {
    name: 'Wired',
    url: 'https://www.wired.com',
    rssUrl: 'https://www.wired.com/feed/rss',
    credibility: 0.85,
    popularity: 0.9
  },
  {
    name: 'AI News',
    url: 'https://artificialintelligence-news.com',
    rssUrl: 'https://artificialintelligence-news.com/feed/',
    credibility: 0.8,
    popularity: 0.75
  }
];

// Para usar via API:
// POST http://localhost:3000/api/sources
// Body: { "name": "TechCrunch", "url": "https://techcrunch.com", "rssUrl": "https://techcrunch.com/feed/", "credibility": 0.9, "popularity": 0.95 }

console.log('Exemplos de fontes RSS para adicionar via API:');
console.log(JSON.stringify(sources, null, 2));

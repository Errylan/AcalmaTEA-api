// Conteúdo para: api/expressions.js

// 1. Importar os nossos dados
import { mockExpressions } from '../data/data.js';
import { resources } from '../data/i18n-data.js';

// 2. Esta é a função principal da API
export default function handler(request, response) {
  
  // 3. Descobrir o idioma pedido (ex: /api/expressions?lang=pt)
  // Se não for pedido, usamos 'en' como padrão.
  const lang = request.query.lang || 'en';
  
  // 4. Buscar o dicionário de tradução correto
  const translations = resources[lang]?.translation;
  
  // Se o idioma não existir (ex: ?lang=fr), devolve um erro
  if (!translations) {
    return response.status(400).json({ error: `Idioma '${lang}' não suportado.` });
  }

  // 5. Transformar os dados
  // Vamos converter isto: { termKey: "key1", meaningKey: "key2" }
  // Nisto: { id: "key1", term: "Texto traduzido", meaning: "Texto traduzido" }
  
  const translatedExpressions = mockExpressions.map(item => {
    return {
      // Usamos a termKey como um ID único
      id: item.termKey, 
      term: translations[item.termKey] || 'TRADUÇÃO EM FALTA',
      meaning: translations[item.meaningKey] || 'TRADUÇÃO EM FALTA',
      example: translations[item.exampleKey] || 'TRADUÇÃO EM FALTA',
    };
  });
  
  // 6. Enviar a resposta!
  // Definimos cabeçalhos para permitir que qualquer site (incluindo a sua app)
  // aceda a estes dados (CORS)
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  // Enviamos o JSON traduzido
  return response.status(200).json(translatedExpressions);
}
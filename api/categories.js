// Conteúdo para: api/categories.js

import { mockChallenges } from '../data/data.js';
import { resources } from '../data/i18n-data.js';

// 1. O MESMO MAPA que está no seu SocialSkillsMenuScreen.js
const categoryKeyMap = {
  basic: 'social_basic',
  communication: 'social_communication',
  understanding: 'social_understanding',
  group: 'social_group',
  conflict: 'social_conflict',
};

export default function handler(request, response) {
  
  // ex: /api/categories?lang=pt
  const { lang = 'en' } = request.query;

  // 1. Carregar as traduções
  const translations = resources[lang]?.translation;
  if (!translations) {
    return response.status(400).json({ error: `Idioma '${lang}' não suportado.` });
  }

  // 2. Obter as chaves das categorias (ex: ['basic', 'communication', ...])
  const categoryKeys = Object.keys(mockChallenges || {});

  // 3. Traduzir as categorias
  const translatedCategories = categoryKeys.map(key => {
    // Procura o título traduzido (ex: 'social_basic')
    const titleKey = categoryKeyMap[key] || key;
    const title = translations[titleKey] || `[${titleKey}]`;
    
    return {
      key: key,   // ex: "basic"
      title: title, // ex: "Interação Social Básica"
    };
  });

  // 4. Definir cabeçalhos CORS
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  // 5. Enviar a lista de categorias traduzidas
  return response.status(200).json(translatedCategories);
}
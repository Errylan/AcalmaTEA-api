// Conteúdo para: api/challenges.js

import { mockChallenges } from '../data/data.js';
import { resources } from '../data/i18n-data.js';

// Função helper para traduzir uma chave, com fallback
const t = (translations, key) => {
  if (!key) return null; // Retorna nulo se a chave for nula (ex: extraKey opcional)
  return translations[key] || `[TRADUÇÃO EM FALTA: ${key}]`;
};

export default function handler(request, response) {
  
  // Apenas precisamos do idioma
  // ex: /api/challenges?lang=pt
  const { lang = 'en' } = request.query;

  // 1. Carregar as traduções
  const translations = resources[lang]?.translation;
  if (!translations) {
    return response.status(400).json({ error: `Idioma '${lang}' não suportado.` });
  }

  // 2. Criar o objeto final
  const allTranslatedChallenges = {};

  // 3. Iterar sobre cada categoria (basic, communication, etc.)
  for (const [category, challengesRaw] of Object.entries(mockChallenges)) {
    
    // Traduzir todos os desafios dentro dessa categoria
    const translatedChallenges = challengesRaw.map(item => {
      
      const translatedSteps = item.stepKeys.map(stepKey => t(translations, stepKey));
      
      return {
        id: item.titleKey, // Usar a titleKey como ID único
        title: t(translations, item.titleKey),
        objective: t(translations, item.objKey),
        steps: translatedSteps,
        extra: t(translations, item.extraKey),
        // IMPORTANTE: Adicionar a categoria a cada desafio para os Favoritos
        category: category, 
      };
    });
    
    // Adicionar a lista traduzida ao objeto final
    allTranslatedChallenges[category] = translatedChallenges;
  }

  // 4. Definir cabeçalhos CORS
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  // 5. Enviar o objeto completo de desafios traduzidos
  // O resultado será: { basic: [...], communication: [...], ... }
  return response.status(200).json(allTranslatedChallenges);
}
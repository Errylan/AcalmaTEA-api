// Conteúdo para: api/regulations.js

import { mockRegulations } from '../data/data.js';
import { resources } from '../data/i18n-data.js';

// Função helper para traduzir uma chave
const t = (translations, key) => {
  return translations[key] || `[TRADUÇÃO EM FALTA: ${key}]`;
};

export default function handler(request, response) {
  
  // Apenas precisamos do idioma
  // ex: /api/regulations?lang=pt
  const { lang = 'en' } = request.query;

  // 1. Carregar as traduções
  const translations = resources[lang]?.translation;
  if (!translations) {
    return response.status(400).json({ error: `Idioma '${lang}' não suportado.` });
  }

  // 2. Traduzir os exercícios de regulação
  const translatedRegulations = mockRegulations.map(item => {
    
    // Traduzir o array de passos (stepKeys)
    const translatedSteps = item.stepKeys.map(stepKey => t(translations, stepKey));
    
    return {
      id: item.titleKey, // Usar a titleKey como ID único
      title: t(translations, item.titleKey),
      description: t(translations, item.descKey),
      steps: translatedSteps,
    };
  });

  // 3. Definir cabeçalhos CORS
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  // 4. Enviar os exercícios traduzidos
  return response.status(200).json(translatedRegulations);
}
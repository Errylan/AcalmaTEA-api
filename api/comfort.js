// Conteúdo para: api/comfort.js

import { mockMotivation, mockBible } from '../data/data.js';
import { resources } from '../data/i18n-data.js';

export default function handler(request, response) {
  
  // Vamos esperar dois parâmetros: lang e type
  // ex: /api/comfort?lang=pt&type=motivation
  const { lang = 'en', type } = request.query;

  // 1. Validar o parâmetro 'type'
  if (!type) {
    return response.status(400).json({ error: "Parâmetro 'type' é obrigatório (ex: 'motivation' ou 'bible')." });
  }

  // 2. Carregar as traduções corretas
  const translations = resources[lang]?.translation;
  if (!translations) {
    return response.status(400).json({ error: `Idioma '${lang}' não suportado.` });
  }

  // 3. Escolher o array de chaves correto (Motivação ou Bíblia)
  let dataKeys;
  if (type === 'motivation') {
    dataKeys = mockMotivation;
  } else if (type === 'bible') {
    dataKeys = mockBible;
  } else {
    return response.status(400).json({ error: "Tipo inválido. Use 'motivation' ou 'bible'." });
  }

  // 4. Traduzir as chaves para texto
  // O resultado será um array simples de frases.
  const translatedItems = dataKeys.map(key => {
    return translations[key] || `[TRADUÇÃO EM FALTA: ${key}]`;
  });

  // 5. Definir cabeçalhos CORS
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  // 6. Enviar as frases traduzidas
  return response.status(200).json(translatedItems);
}
import { mockMoods } from '../data/data.js';
import { resources } from '../data/i18n-data.js';

export default function handler(request, response) {
  const lang = request.query.lang || 'en';
  const translations = resources[lang]?.translation;

  if (!translations) {
    return response.status(400).json({ error: `Idioma '${lang}' não suportado.` });
  }

  // Mapeia os humores e já traduz o título
  const translatedMoods = mockMoods.map(item => ({
    key: item.key,
    emoji: item.emoji,
    title: translations[item.titleKey] || item.titleKey 
  }));

  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  return response.status(200).json(translatedMoods);
}
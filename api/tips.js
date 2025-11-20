import { mockTips } from '../data/data.js';
import { resources } from '../data/i18n-data.js';

export default function handler(request, response) {
  const lang = request.query.lang || 'en';
  const translations = resources[lang]?.translation;

  if (!translations) return response.status(400).json({ error: 'Idioma não suportado' });

  const translatedTips = mockTips.map(item => ({
    id: item.id,
    screen: item.screen,
    text: translations[item.textKey] || item.textKey
  }));

  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  return response.status(200).json(translatedTips);
}
// acalmatea-api/api/onboarding.js

import { mockOnboarding } from '../data/data.js';
import { resources } from '../data/i18n-data.js';

export default function handler(request, response) {
  const lang = request.query.lang || 'en';
  const translations = resources[lang]?.translation;

  if (!translations) {
    return response.status(400).json({ error: `Idioma '${lang}' não suportado.` });
  }

  const translatedSlides = mockOnboarding.map(item => ({
    id: item.id,
    // Envia a chave para procurar no mapa local (ex: 'img_logo')
    imageKey: item.imageKey, 
    // Envia o URL direto se existir (ex: 'https://.../natal.jpg')
    imageUrl: item.imageUrl || null, 
    title: translations[item.titleKey] || item.titleKey,
    description: translations[item.descKey] || item.descKey
  }));

  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  return response.status(200).json(translatedSlides);
}
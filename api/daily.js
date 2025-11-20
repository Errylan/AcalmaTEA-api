import { mockMotivation, mockTips, mockExpressions, mockSpecialDates } from '../data/data.js';
import { resources } from '../data/i18n-data.js';

export default function handler(request, response) {
  const lang = request.query.lang || 'en';
  const translations = resources[lang]?.translation;

  if (!translations) return response.status(400).json({ error: 'Idioma não suportado' });

  // 1. Data de hoje (Ajustada para Brasil UTC-3 aproximadamente)
  const now = new Date();
  now.setHours(now.getHours() - 3);
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const todayKey = `${month}-${day}`;

  // 2. Verificar se é dia especial (respeitando o idioma)
  const specialEvent = mockSpecialDates ? mockSpecialDates.find(item => {
    const isToday = item.date === todayKey;
    const isRegionCorrect = item.onlyLang ? item.onlyLang === lang : true;
    return isToday && isRegionCorrect;
  }) : null;

  let resultItem;

  if (specialEvent) {
    // É FERIADO/ESPECIAL!
    resultItem = {
      type: 'event', 
      text: translations[specialEvent.textKey] || specialEvent.textKey
    };
  } else {
    // DIA NORMAL (Sorteio)
    const pool = [
      ...(mockMotivation || []).map(key => ({ type: 'motivation', text: translations[key] })),
      ...(mockTips || []).map(item => ({ type: 'tip', text: translations[item.textKey] })),
      ...(mockExpressions || []).map(item => ({ 
          type: 'expression', 
          text: `${translations[item.termKey]}: ${translations[item.meaningKey]}` 
      }))
    ];
    
    resultItem = pool.length > 0 
      ? pool[Math.floor(Math.random() * pool.length)] 
      : { type: 'tip', text: "Olá! Tem um ótimo dia." };
  }

  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  return response.status(200).json(resultItem);
}
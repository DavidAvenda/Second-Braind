
export const getDefaultLanguage = (): string => {
  const lang = navigator.language || 'en-US'
  const supported = ['en-US', 'es-ES', 'es-MX', 'de-DE', 'fr-FR', 'ru-RU', 'es-CO']
  return supported.includes(lang) ? lang : 'en-US'
}

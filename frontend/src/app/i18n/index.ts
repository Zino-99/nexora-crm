import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import frAuth from './locales/fr/auth.json'
import enAuth from './locales/en/auth.json'

i18n.use(initReactI18next).init({
  resources: {
    fr: { auth: frAuth },
    en: { auth: enAuth },
  },
  lng: 'fr',
  fallbackLng: 'fr',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n

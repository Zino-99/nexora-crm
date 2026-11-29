import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import frAuth from './locales/fr/auth.json'
import enAuth from './locales/en/auth.json'
import frDashboard from './locales/fr/dashboard.json'
import enDashboard from './locales/en/dashboard.json'

i18n.use(initReactI18next).init({
  resources: {
    fr: { auth: frAuth, dashboard: frDashboard },
    en: { auth: enAuth, dashboard: enDashboard },
  },
  lng: 'fr',
  fallbackLng: 'fr',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

const resources = {
  fr: {
    translation: {
      welcome: "UniRide - Covoiturage",
      login: "Se connecter",
      register: "Créer un compte",
      adminPanel: "Validation des Étudiants",
      validate: "Valider",
      logout: "Déconnexion",
      pending: "En attente de validation"
    }
  },
  en: {
    translation: {
      welcome: "UniRide - Carpooling",
      login: "Login",
      register: "Create Account",
      adminPanel: "Student Validation",
      validate: "Approve",
      logout: "Logout",
      pending: "Pending approval"
    }
  }
};

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  resources,
  lng: Localization.getLocales()[0]?.languageCode || 'fr',
  fallbackLng: 'fr',
  interpolation: { escapeValue: false }
});

export default i18n;
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  lng: 'en',
  fallbackLng: 'en',
  resources: {
    en: { translation: { home: 'Games', settings: 'Settings' } },
    fa: { translation: { home: 'بازی‌ها', settings: 'تنظیمات' } },
    ar: { translation: { home: 'الألعاب', settings: 'الإعدادات' } },
  },
});
export default i18n;

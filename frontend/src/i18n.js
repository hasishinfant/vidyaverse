import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          welcome: 'Welcome back',
          dashboard: 'Dashboard',
          practice: 'Practice',
          analytics: 'Analytics',
          settings: 'Settings',
          logout: 'Logout',
          cci: 'Confidence & Clarity Index',
          accuracy: 'Accuracy',
          explanation: 'Explanation Quality',
          hints: 'Hint Usage',
          getStarted: 'Start Practice'
        }
      },
      hi: {
        translation: {
          welcome: 'स्वागत है',
          dashboard: 'डैशबोर्ड',
          practice: 'अभ्यास',
          analytics: 'एनालिटिक्स',
          settings: 'सेटिंग्स',
          logout: 'लॉगआउट',
          cci: 'आत्मविश्वास और स्पष्टता सूचकांक',
          accuracy: 'सटीकता',
          explanation: 'स्पष्टीकरण की गुणवत्ता',
          hints: 'संकेत का उपयोग',
          getStarted: 'अभ्यास शुरू करें'
        }
      },
      ta: {
        translation: {
          welcome: 'நல்வரவு',
          dashboard: 'டாஷ்போர்டு',
          practice: 'பயிற்சி',
          analytics: 'பகுப்பாய்வு',
          settings: 'அமைப்புகள்',
          logout: 'வெளியேறு',
          cci: 'நம்பிக்கை மற்றும் தெளிவு குறியீடு',
          accuracy: 'துல்லியம்',
          explanation: 'விளக்கத் தரம்',
          hints: 'குறிப்பு பயன்பாடு',
          getStarted: 'பயிற்சியைத் தொடங்கு'
        }
      },
      te: {
        translation: {
          welcome: 'స్వాగతం',
          dashboard: 'డాష్‌బోర్డ్',
          practice: 'అభ్యాసం',
          analytics: 'విశ్లేషణలు',
          settings: 'సెట్టింగ్‌లు',
          logout: 'లాగ్అవుట్',
          cci: 'ఆత్మవిశ్వాసం మరియు స్పష్టత సూచిక',
          accuracy: 'ఖచ్చితత్వం',
          explanation: 'వివరణ నాణ్యత',
          hints: 'సూచన ఉపయోగం',
          getStarted: 'అభ్యాసాన్ని ప్రారంభించండి'
        }
      }
    }
  });

export default i18n;

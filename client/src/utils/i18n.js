import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Navigation
      pricing: 'Pricing',
      login: 'Login',
      logout: 'Logout',
      
      // Header
      tagline: 'Your Imagination, Our AI — The Ultimate Text-to-Image Tool',
      heroTitle: 'Turn text to {{highlight}}, in seconds',
      heroHighlight: 'Image',
      heroDescription: 'Let your imagination run wild. With AI, your words become stunning visuals in just seconds.',
      generateImages: 'Generate Images',
      generatedFrom: 'Generated images from imagify',
      
      // Steps
      stepsTitle: 'From Text to Image: How It Works',
      stepsSubtitle: 'Convert Your Words into Visually Striking Images',
      step1Title: 'Describe Your Vision',
      step1Desc: 'Type a phrase, sentence, or paragraph that describes the image you want to create.',
      step2Title: 'Watch the Magic',
      step2Desc: 'Our AI-powered engine will transform your text into a high-quality, unique image in seconds.',
      step3Title: 'Download & Share',
      step3Desc: 'Instantly download your creation or share it with the world directly from our platform.',
      
      // Description
      createAIImages: 'Create AI Images',
      unleashCreativity: 'Turn your imagination into visuals',
      creativityTitle: 'Unleash Creativity with Our AI-Powered Text-to-Image Generator',
      creativityDesc1: 'Turn your ideas into stunning visuals with our free AI image generator. Whether you need eye-catching designs or unique concepts, our tool converts your words into compelling images in seconds. Just describe it—and see it come to life instantly.',
      creativityDesc2: 'Enter a simple text prompt, and our advanced AI will generate high-quality visuals in moments. From product prototypes to character illustrations and creative concepts that haven\'t even been imagined yet—everything is possible. With cutting-edge AI technology at your fingertips, your creativity has no limits.',
      
      // Testimonials
      testimonials: 'Customer Testimonials',
      testimonialsSubtitle: 'What Our Users Are Saying',
      
      // Generate Button
      seeTheMagic: 'See the magic. Try Now',
      
      // Login/Register
      welcomeBack: 'Welcome back to the premium experience',
      joinCommunity: 'Join our exclusive community today',
      signUp: 'Sign Up',
      signIn: 'Sign In',
      createAccount: 'Create Account',
      fullName: 'Full Name',
      emailAddress: 'Email Address',
      password: 'Password',
      forgotPassword: 'Forgot Password?',
      dontHaveAccount: 'Don\'t have an account?',
      alreadyHaveAccount: 'Already have an account?',
      joinNow: 'Join Now',
      processing: 'Processing...',
      
      // Result Page
      aiImageGenerator: 'AI Image Generator',
      generateStunning: 'Generate stunning images from text',
      loading: 'Loading.....',
      describePlaceholder: 'Describe what you want to generate',
      generate: 'Generate',
      generateAnother: 'Generate Another',
      download: 'Download',
      
      // Credits
      creditsLeft: 'Credits Left',
      
      // Common
      hi: 'Hi',
      close: 'Close',
    },
  },
  es: {
    translation: {
      // Navigation
      pricing: 'Precios',
      login: 'Iniciar Sesión',
      logout: 'Cerrar Sesión',
      
      // Header
      tagline: 'Tu Imaginación, Nuestra IA — La Herramienta Definitiva de Texto a Imagen',
      heroTitle: 'Convierte texto en {{highlight}}, en segundos',
      heroHighlight: 'Imagen',
      heroDescription: 'Deja volar tu imaginación. Con IA, tus palabras se convierten en imágenes impresionantes en segundos.',
      generateImages: 'Generar Imágenes',
      generatedFrom: 'Imágenes generadas desde imagify',
      
      // Common
      hi: 'Hola',
      close: 'Cerrar',
    },
  },
  fr: {
    translation: {
      // Navigation
      pricing: 'Tarification',
      login: 'Connexion',
      logout: 'Déconnexion',
      
      // Header
      tagline: 'Votre Imagination, Notre IA — L\'Outil Ultime de Texte vers Image',
      heroTitle: 'Transformez le texte en {{highlight}}, en secondes',
      heroHighlight: 'Image',
      heroDescription: 'Laissez libre cours à votre imagination. Avec l\'IA, vos mots deviennent des visuels époustouflants en quelques secondes.',
      generateImages: 'Générer des Images',
      generatedFrom: 'Images générées depuis imagify',
      
      // Common
      hi: 'Salut',
      close: 'Fermer',
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: process.env.NODE_ENV === 'development',
    
    interpolation: {
      escapeValue: false,
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

export default i18n;

import { baseUrl } from '../lib/url';

// Informations centrales de l'entreprise — source unique utilisée partout (pages, footer, JSON-LD).
const url = new URL(baseUrl, import.meta.env.SITE).href.replace(/\/$/, '');

export const SITE = {
  url,
  name: 'Aixtudio-Montage',
  legalName: 'Aixtudio Montage',
  owner: {
    name: 'Stéphanie Vannel',
    firstName: 'Stéphanie',
    jobTitle: 'Vidéaste & Monteuse',
  },
  email: 'contact@aixtudio-montage.fr',
  phone: '+33678574877',
  phoneDisplay: '06 78 57 48 77',
  address: {
    street: '23 Avenue Henri Malacrida',
    postalCode: '13100',
    city: 'Aix-en-Provence',
    region: "Provence-Alpes-Côte d'Azur",
    country: 'FR',
  },
  geo: { lat: 43.5355, lng: 5.4565 },
  areaServed: ['Aix-en-Provence', 'Marseille', 'Bouches-du-Rhône', 'Provence', 'France'],
  social: {
    instagram: 'https://www.instagram.com/aixtudio_montage/',
    linkedin: 'https://www.linkedin.com/company/aixtudio-montage/',
    youtube: 'https://www.youtube.com/@Aixtudio-Montage',
    facebook: 'https://www.facebook.com/profile.php?id=61588302995678',
  },
  legal: {
    host: 'Couveuse Interface',
    hostAddress: '83 La Canebière, 13001 Marseille',
    siret: '429 116 965 00055',
    siren: '429 116 965',
    vat: 'FR81 429 116 965',
  },
  /**
   * Point d'envoi des formulaires (contact, rendez-vous, devis mariage).
   * Laisser vide = repli automatique sur un e-mail pré-rempli (mailto).
   * Exemple : 'https://formspree.io/f/xxxxxxx' ou 'https://api.web3forms.com/submit'.
   */
  formEndpoint: '',
  /** Clé d'accès éventuelle (Web3Forms), envoyée en champ caché "access_key". */
  formAccessKey: '',
} as const;


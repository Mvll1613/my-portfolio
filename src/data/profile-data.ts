const PHONE_NUMBER = '0811-1379-988'
const EMAIL = 'marvellchristian1613@gmail.com'
const INSTAGRAM_URL = 'https://www.instagram.com/mvll16_/'
const WHATSAPP_URL = 'https://wa.me/628111379988'
const LINKEDIN_URL = 'https://www.linkedin.com/in/marvell-christian-57788521b/'

const ABOUT_ME_BIO = `I enjoy both sides of building a product: designing the interface in Figma, then bringing it to life as a full-stack web app. My work so far ranges from a mobile e-commerce concept to a receipt system for my family's small business.`

const ABOUT_ME_DATA = [
  {
    label: 'Focus',
    value: 'UI/UX design & full-stack web'
  },
  {
    label: 'Highlight',
    value: '3rd place, UI/UX competition'
  },
  {
    label: 'Hobbies',
    value: 'Playing & listening to music'
  }
]

const SKILLS = [
  'Figma',
  'UI/UX Design',
  'Vue.js',
  'TypeScript',
  'JavaScript',
  'HTML & CSS',
  'Tailwind CSS',
  'Git & GitHub'
]

const SOCIAL_MEDIA_DATA = [
  {
    src: '/instagram.png',
    alt: 'Instagram',
    url: INSTAGRAM_URL
  },
  {
    src: '/whatsapp.png',
    alt: 'WhatsApp',
    url: WHATSAPP_URL
  },
  {
    src: '/linkedin.png',
    alt: 'LinkedIn',
    url: LINKEDIN_URL
  }
]

const CONTACT_DATA = [
  {
    src: '/whatsapp.png',
    name: 'WhatsApp',
    label: PHONE_NUMBER,
    url: WHATSAPP_URL
  },
  {
    src: '/gmail.svg',
    name: 'Email',
    label: EMAIL,
    url: `mailto:${EMAIL}`
  },
  {
    src: '/linkedin.png',
    name: 'LinkedIn',
    label: 'Marvell Christian.W',
    url: LINKEDIN_URL
  },
  {
    src: '/instagram.png',
    name: 'Instagram',
    label: '@mvll16_',
    url: INSTAGRAM_URL
  }
]

export {
  ABOUT_ME_BIO,
  ABOUT_ME_DATA,
  SKILLS,
  SOCIAL_MEDIA_DATA,
  CONTACT_DATA
}

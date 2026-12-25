const name = 'MWASUE Investment Limited'

const whatsappMessage = `Hello ${name}! I'm interested in your catering services. Please send me more information.`

export const site = {
  name,
  shortName: 'MWASUE',
  description:
    'Catering for weddings, corporate events and private parties in Kitwe, Kalulushi and across the Copperbelt, Zambia.',
  phone: { display: '0965994659', href: 'tel:+260965994659' },
  whatsapp: {
    display: '0970445730',
    href: `https://wa.me/260970445730?text=${encodeURIComponent(whatsappMessage)}`,
  },
  email: 'mwasueinvestmentltd@gmail.com',
  bookingNotice: '48 hours minimum, 2 weeks recommended',
  responseTime: 'within 24 hours',
  areas: {
    primary: ['Kitwe', 'Kalulushi'],
    extended: ['Ndola', 'Mufulira', 'Other locations'],
  },
}

export const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

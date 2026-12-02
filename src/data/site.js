export const SITE = {
  name: 'Lucky Food Court',
  domain: 'luckyfoodcourt.in',
  tagline: 'Dum-sealed biryanis & fiery starters from the heart of Tuni',
  phone: '+919393093863',
  phoneDisplay: '+91 93930 93863',
  // WhatsApp number that receives direct orders (country code + number, digits only)
  whatsapp: '919393093863',
  address: 'Opposite Raja Grounds, S. Annavaram Road, Tuni, Andhra Pradesh',
  hours: '11:00 AM – 10:00 PM',
  openHour: 11,
  closeHour: 22,
  costForTwo: 200,
  rating: 3.9,
  reviewCount: 226,
  mapsUrl: 'https://www.google.com/maps?q=17.3556752,82.5426133',
  mapsEmbed: 'https://www.google.com/maps?q=17.3556752,82.5426133&z=16&output=embed',
  links: {
    instagram: 'https://www.instagram.com/lucky_food_court_/',
    zomato: 'https://www.zomato.com/tuni/lucky-food-court-tuni-locality/order',
    magicpin: 'https://magicpin.in/Tuni/Tuni/Restaurant/Lucky-Food-Court/store/3520ca',
    justdial: 'https://www.justdial.com/Tuni/Lucky-Food-Court/9999P8854-8854-200330171633-L1Y3_BZDET',
  },
  packagingFee: 20,
  minDeliveryOrder: 199,
}

export function isOpenNow(date = new Date()) {
  const h = date.getHours() + date.getMinutes() / 60
  return h >= SITE.openHour && h < SITE.closeHour
}

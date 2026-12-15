// Contact facts used across the site. Plain JS: also imported by the build scripts.
export const COMPANY = {
  name: 'Swan Digital Solutions',
  phone: '+91 83105 79306',
  phoneHref: 'tel:+918310579306',
  email: 'hello@swandigitalsolutions.com',
  emailHref: 'mailto:hello@swandigitalsolutions.com',
  website: 'www.swandigitalsolutions.com',
  location: 'Devanahalli, Bengaluru, Karnataka, India',
  mapHref: 'https://maps.app.goo.gl/jn6brte3hF1NjiKn7',
}

/** WhatsApp chat link, optionally with the message already written. */
export const whatsappHref = (text = 'Hello Swan Digital Solutions, I would like to discuss a project.') =>
  `https://wa.me/918310579306?text=${encodeURIComponent(text)}`

export const SHOP = {
  name: 'ARTSHOP',
  address: '6 Northern Ave',
  city: 'Yerevan',
  hours: { open: 10, close: 22, label: '10 AM – 10 PM', days: 'Every day' },
  email: 'hello@artshop.example',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=6+Northern+Ave+Yerevan',
}

const img = (id, w) => `/images/photo-${id}${w ? `-${w}` : ''}.webp`
export const photo = (id, widths = [500, 960]) => ({
  src: img(id, widths[widths.length - 1]),
  srcSet: widths.map((w) => `${img(id, w)} ${w}w`).join(', '),
})

export const CATEGORIES = [
  {
    id: 'ceramics',
    name: 'Ceramics',
    line: 'Small vases, bowls and glazed pieces made by hand.',
    photo: 'f346998',
    widths: [500, 960],
    alt: 'A rose in a small blue-glazed vase beside a glazed ceramic bowl on a wooden table',
    pos: '50% 50%',
  },
  {
    id: 'paper',
    name: 'Paper & notebooks',
    line: 'Sketchbooks and notebooks for people who draw and write.',
    photo: 'd183',
    widths: [500, 960],
    alt: 'An open blank notebook with a ribbon marker and a pencil on a dark wooden table',
    pos: '50% 50%',
  },
  {
    id: 'tools',
    name: 'Drawing tools',
    line: 'Pencils, colour and tools, boxed as gifts for makers.',
    photo: 'c822',
    widths: [500, 960],
    alt: 'Two sharpened grey pencils on a flat yellow background',
    pos: '30% 50%',
  },
  {
    id: 'home',
    name: 'For the home',
    line: 'Lamps, textiles and objects for a shelf or a table.',
    photo: 'd88',
    widths: [500, 960],
    alt: 'A cream ceramic lamp on a glossy table, long shadows across a white wall',
    pos: '50% 40%',
  },
  {
    id: 'books',
    name: 'Art books',
    line: 'Picture books and monographs for a coffee table.',
    photo: 'c877',
    widths: [500, 960],
    alt: 'Close-up of stacked books with soft page edges',
    pos: '50% 50%',
  },
]

export const PACKAGING = [
  { name: 'Paper wrap', text: 'Heavy paper, folded square and tied with cord.' },
  { name: 'Gift box', text: 'A rigid box with tissue, sized to the piece inside.' },
  { name: 'Hand-written card', text: 'Your message, written by us in ink.' },
]

export const OCCASIONS = ['Birthday', 'Wedding', 'Thank-you', 'Housewarming', 'Team or client gift', 'Something else']

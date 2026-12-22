// ============================================================
//  EDIT EVERYTHING THE CLIENT NEEDS TO CHANGE IN THIS ONE FILE
// ============================================================

export const BRAND = 'Amicable Nature'
export const PRODUCT = 'Happy Family Man Power'

// WhatsApp number in international format, digits only (no +, no spaces).
// e.g. Nigerian 0803 123 4567  ->  2348031234567
export const WHATSAPP_NUMBER = '2349063940769'

export const CURRENCY = '₦'

// Packages. `tag` is optional.
export const PACKAGES = [
  { id: 'solo', bottles: 1, price: 15000, label: 'Starter', note: '1 bottle · ~1 week' },
  { id: 'duo', bottles: 2, price: 25000, label: 'Beast Mode', note: '2 bottles · ~2 weeks', tag: 'Most popular', save: 5000 },
  { id: 'trio', bottles: 3, price: 30000, label: 'King Size', note: '3 bottles · full course', tag: 'Best value', save: 15000 },
]

// ------------------------------------------------------------
//  GOOGLE FORM (optional). Leave FORM_ACTION empty to skip it;
//  orders will still go straight to WhatsApp.
//
//  How to fill this in:
//  1. Create a Google Form with short-answer questions:
//     Name, Phone, Backup phone, Package, State, Address
//  2. Click ⋮ > "Get pre-filled link", type anything in each box,
//     click "Get link" and copy it.
//  3. In that link you'll see  entry.123456789=...  for each field.
//     Put those numbers below.
//  4. FORM_ACTION is your form URL with /viewform replaced by
//     /formResponse, e.g.
//     https://docs.google.com/forms/d/e/XXXXXXXX/formResponse
// ------------------------------------------------------------
export const GOOGLE_FORM = {
  FORM_ACTION: '',
  fields: {
    name: 'entry.0000000001',
    phone: 'entry.0000000002',
    phone2: 'entry.0000000003',
    package: 'entry.0000000004',
    state: 'entry.0000000005',
    address: 'entry.0000000006',
  },
}

// ------------------------------------------------------------
//  REVIEWS: only put REAL customer reviews here (with their
//  permission). The section stays hidden while this is empty.
//  Example: { name: 'Tunde, Lagos', text: 'Delivered in 2 days...' }
// ------------------------------------------------------------
export const REVIEWS = []

// Optional: screenshots of real WhatsApp feedback placed in /public,
// e.g. ['/review1.jpg', '/review2.jpg']. Hidden while empty.
export const REVIEW_SCREENSHOTS = []

// ------------------------------------------------------------
//  PHOTOS, VIDEOS & CAROUSELS
//  Put files in /public/media, then set src (or add to images).
//  Until filled, each slot shows a dashed box with its label.
//  See MEDIA.md for where each slot sits on the page.
// ------------------------------------------------------------
export const MEDIA = {
  picture1: { label: 'PICTURE 1', src: 'media/picture1.jpg', alt: '' },
  picture2: { label: 'PICTURE 2', src: 'media/cum-1.jpg', alt: '' },
  picture3: { label: 'PICTURE 3', src: 'media/cum-2.jpg', alt: '' },
  picture4: { label: 'PICTURE 4', src: 'media/porn-2.jpg', alt: '' },
  picture5: { label: 'PICTURE 5', src: 'media/disappointment.jpg', alt: '' },
  picture6: { label: 'PICTURE 6', src: 'media/fucking.gif', alt: '' },
  video1: { label: 'VIDEO 1', src: 'media/porn.webm', poster: '' },
  video2: { label: 'VIDEO 2', src: 'media/stroking.mp4', poster: '' },
}

// Carousels: add as many images as you like, e.g.
//   images: ['/media/c1-1.jpg', '/media/c1-2.jpg', '/media/c1-3.jpg']
// Empty = shows `placeholders` dashed slides.
export const CAROUSELS = {
  carousel1: { label: 'CAROUSEL 1', images: ['media/dick-1.jpg', 'media/dick-2.jpg', 'media/dick-3.jpg', 'media/dick-4.jpg'], placeholders: 5 },
  carousel2: { label: 'CAROUSEL 2', images: ['media/porn-1.jpg', 'media/porn-2.jpg', 'media/porn-3.jpg', 'media/porn-4.jpg'], placeholders: 5 },
  carousel3: { label: 'CAROUSEL 3', images: ['media/porn-5.jpg', 'media/porn-6.jpg', 'media/porn-7.jpg', 'media/cum-3.jpg'], placeholders: 5 },
}

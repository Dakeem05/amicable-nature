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
//  PHOTOS & VIDEOS
//  Put files in /public/media and set src, e.g. src: '/media/video1.mp4'
//  Until src is set, the page shows a labelled placeholder box.
//  Videos: MP4 (H.264), under ~8 MB, 16:9 for video1, 9:16 for video2.
//  Photos: JPG/WebP, ~1600px on the long side.
// ------------------------------------------------------------
export const MEDIA = {
  video1: {
    label: 'VIDEO 1: Bedroom teaser',
    hint: 'Short loop (10–20s). Couple in a dim bedroom, close and playful, clothed or under sheets. Suggestive, no nudity.',
    src: '', poster: '',
  },
  picture1: {
    label: 'PICTURE 1: The problem',
    hint: 'Man sitting on the edge of the bed looking frustrated, partner turned away in the background.',
    src: '', alt: 'Frustrated man sitting on the edge of a bed',
  },
  picture2: {
    label: 'PICTURE 2: The confident man',
    hint: 'Strong shirtless man, moody lighting. Confident, powerful.',
    src: '', alt: 'Confident man',
  },
  picture3: {
    label: 'PICTURE 3: Happy couple',
    hint: 'Couple laughing together in bed under the sheets, morning light. Satisfied, close.',
    src: '', alt: 'Happy couple in bed',
  },
  video2: {
    label: 'VIDEO 2: Product / customer video',
    hint: 'Vertical (9:16). Client showing the product and explaining it, or a REAL customer talking about results (with permission).',
    src: '', poster: '',
  },
  picture4: {
    label: 'PICTURE 4: Final banner',
    hint: 'Wide shot. Couple embracing in a dark, warm-lit bedroom, faces close. Sensual, no nudity.',
    src: '', alt: 'Couple embracing',
  },
}

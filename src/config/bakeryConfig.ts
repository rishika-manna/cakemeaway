export interface CakeGalleryItem {
  id: string;
  title: string;
  category: 'customised' | 'bento' | 'celebration';
  categoryLabel: string;
  imageUrl: string;
  alt: string;
  aestheticNote: string;
  occasionTag: string;
  highlights: string[];
  aspectClass: string;
}

export interface CollectionCategory {
  index: string;
  id: 'customised' | 'bento' | 'celebration';
  title: string;
  tagline: string;
  description: string;
  featuredImage: string;
  featuredAlt: string;
  accentBg: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isEditablePlaceholder?: boolean;
}

export interface OperatingLocationConfig {
  /**
   * Toggle `confirmed` to true and set `confirmedCity` once the bakery owner
   * confirms whether operations are based in Chaibasa, Bengaluru, or elsewhere.
   * While `confirmed` is false, neither unverified city is published on the site.
   */
  confirmed: boolean;
  confirmedCity: string;
  unconfirmedPublicLabel: string;
  unconfirmedFaqCopy: string;
}

export const BAKERY_CONFIG = {
  brandName: 'CAKE ME AWAY',
  tagline: 'Turn your imagination into your cakes.',
  positioning: '100% Vegetarian · Egg-Free Cloud Bakery',
  orderStatus: 'Open for Orders',
  orderModel: 'Pre-Orders Only',
  contact: {
    whatsappDisplay: '7992218591',
    whatsappInternational: '917992218591',
    whatsappBaseUrl: 'https://wa.me/917992218591',
    defaultPrefillMessage:
      "Hi Cake Me Away! I'd love to enquire about a customised cake. I have an idea/reference I'd like to share.",
    instagramHandle: '@cakemeawaycbsa',
    instagramUrl: 'https://www.instagram.com/cakemeawaycbsa/',
  },
  operatingLocation: {
    confirmed: false,
    confirmedCity: '',
    unconfirmedPublicLabel: 'Cloud Bakery · Location confirmed upon enquiry',
    unconfirmedFaqCopy:
      'We operate exclusively as a customised cloud bakery (no walk-in storefront or dine-in café). Current operating city & pickup/dispatch details are confirmed directly with you when you message us on WhatsApp — [Editable Location Placeholder: Owner to confirm operating city].',
  } satisfies OperatingLocationConfig,
  editablePlaceholders: {
    leadTime:
      'Because every creation is baked to pre-order from scratch, please reach out early via WhatsApp so we can check slot availability for your date — [Editable Lead-Time Placeholder: Owner to confirm minimum advance notice].',
    flavoursAndPricing:
      'Custom cake pricing depends on your chosen design, complexity, size, and flavour pairing. Message us on WhatsApp with your reference photo and occasion to discuss available options and receive a tailored quote.',
    orderConfirmation:
      'Submitting an enquiry starts a design conversation — your pre-order is only confirmed once availability, design details, and terms are agreed directly with Cake Me Away on WhatsApp.',
  },
};

export const COLLECTION_CATEGORIES: CollectionCategory[] = [
  {
    index: '01',
    id: 'customised',
    title: 'Customised Cakes',
    tagline: 'Your imagination, brought to life in buttercream.',
    description:
      'Personalised cakes designed around your ideas, themes, colours and celebrations — crafted 100% egg-free from your visual references.',
    featuredImage: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc_c46881c5.png',
    featuredAlt:
      'Customised ocean-inspired buttercream cake adorned with pastel coral shells, starfish, edible pearls, and golden crumb sand',
    accentBg: '#FBE0E5',
  },
  {
    index: '02',
    id: 'bento',
    title: 'Bento Cakes',
    tagline: 'Small in size. Huge in personality.',
    description:
      'Adorable, individual-sized cakes tucked into classic clamshell boxes — made for intimate celebrations, thoughtful surprises and little moments.',
    featuredImage: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__2__ebbf034e.png',
    featuredAlt:
      'Blush pink Happy Birthday bento cake nestled in a clamshell box with magenta satin ribbon bows, buttercream frills, and pearls',
    accentBg: '#F6DE9C',
  },
  {
    index: '03',
    id: 'celebration',
    title: 'Celebration Cakes',
    tagline: 'Because some moments deserve an extra layer of magic.',
    description:
      'Multi-tier silhouettes, vintage Lambeth piping, delicate florals and milestone creations crafted for birthdays, anniversaries and cherished gatherings.',
    featuredImage: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__5__a476f295.png',
    featuredAlt:
      'Three-tier lavender and ivory fault-line celebration cake with gold-painted deckle edges, ranunculus blooms, pearls, and a tall gold spiral candle',
    accentBg: '#C8D8B0',
  },
];

export const CAKE_GALLERY_ITEMS: CakeGalleryItem[] = [
  {
    id: 'coastal-reef-dream',
    title: 'Sunlit Shoreline Sculpt',
    category: 'customised',
    categoryLabel: 'Customised Theme Inspiration',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc_c46881c5.png',
    alt: 'Customised coastal theme cake with pastel blue wave buttercream, coral starfish, sculpted shells, pearl bubbles, and biscuit crumb sand',
    aestheticNote:
      'Textured wave buttercream paired with sculpted coral shells, starfish, and delicate pearl accents.',
    occasionTag: 'Themed Birthdays · Coastal Dreams',
    highlights: ['100% Egg-Free', 'Custom Palette', 'Sculpted Toppers'],
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'satin-bow-bento',
    title: 'Ribbon Bow Bento Box',
    category: 'bento',
    categoryLabel: 'Bento Cake Inspiration',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__2__ebbf034e.png',
    alt: 'Pink buttercream bento cake in an open bento box tied with four magenta satin ribbon bows, piped garlands, edible pearls, and gold Happy Birthday lettering',
    aestheticNote:
      'Coquette satin ribbons meet piped buttercream swags inside a charming clamshell bento presentation.',
    occasionTag: 'Intimate Birthdays · Gifting',
    highlights: ['100% Egg-Free', 'Bento Presentation', 'Satin Bow Detail'],
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'lambeth-heart',
    title: 'Vintage Heart Lambeth',
    category: 'bento',
    categoryLabel: 'Heart & Vintage Inspiration',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__3__99814256.png',
    alt: 'Blush pink heart-shaped cake decorated with cherry-coral Lambeth piped shell borders, white pearl swags, and handwritten happy birthday script',
    aestheticNote:
      'Heart-shaped blush buttercream framed by retro piped borders, pearl swags, and hand-piped script.',
    occasionTag: 'Birthdays · Romantic Surprises',
    highlights: ['100% Egg-Free', 'Heart Silhouette', 'Piped Script'],
    aspectClass: 'aspect-square',
  },
  {
    id: 'lavender-faultline',
    title: 'Lavender Deckle Tier',
    category: 'celebration',
    categoryLabel: 'Celebration Inspiration',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__5__a476f295.png',
    alt: 'Three-tier lavender and buttercream cake with gold deckle edges, ranunculus flowers, scattered pearls, and a tall gold spiral candle',
    aestheticNote:
      'Cascading lilac and ivory buttercream tiers finished with hand-painted gold ridges and fresh floral clusters.',
    occasionTag: 'Milestones · Grand Celebrations',
    highlights: ['100% Egg-Free', 'Multi-Tier Drama', 'Gold Edge Detail'],
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'pearl-sixty-ruffle',
    title: 'Pearl & Ruffle Milestone',
    category: 'celebration',
    categoryLabel: 'Celebration Inspiration',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__1__c533c92d.png',
    alt: 'Ivory buttercream celebration cake with vertical ruffled sides, delicate blush baby breath halo, and pearl-arranged 60 milestone topper',
    aestheticNote:
      'Architectural vertical buttercream pleats crowned with a floral halo and pearl-set milestone numerals.',
    occasionTag: 'Milestone Birthdays · Family Gatherings',
    highlights: ['100% Egg-Free', 'Pleated Buttercream', 'Pearl Numerals'],
    aspectClass: 'aspect-square',
  },
  {
    id: 'rose-gold-anniversary',
    title: 'Blush Rosette Anniversary',
    category: 'celebration',
    categoryLabel: 'Celebration Inspiration',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__4__fd787666.png',
    alt: 'Textured ivory buttercream anniversary cake with piped pink rose clusters, gold leaf flecks, edible gold pearls, and Happy Anniversary topper',
    aestheticNote:
      'Combed buttercream texture accented by blush rosette swirls, gold leaf specks, and delicate pearls.',
    occasionTag: 'Anniversaries · Dinner Celebrations',
    highlights: ['100% Egg-Free', 'Combed Texture', 'Gold Leaf Accents'],
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'heartbeat-minimalist',
    title: 'Heartbeat & Ribbon Note',
    category: 'customised',
    categoryLabel: 'Minimalist Custom Inspiration',
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_91qcwj91qcwj91qc__6__762ea97f.png',
    alt: 'Minimalist smooth ivory cake topped with two sculpted red hearts, a gold piped heartbeat line, and a personalised pink ribbon plaque',
    aestheticNote:
      'Minimalist ivory canvas featuring sculpted crimson hearts, delicate gold linework, and a custom name banner.',
    occasionTag: 'Personalised Gifting · Sweet Gestures',
    highlights: ['100% Egg-Free', 'Minimalist Linework', 'Custom Plaque'],
    aspectClass: 'aspect-square',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'egg-free',
    question: 'Are all cakes egg-free?',
    answer:
      'Yes — 100% of our cakes are completely vegetarian and egg-free (🥚❌). Making joyful, dreamy cakes without eggs is at the very heart of Cake Me Away.',
  },
  {
    id: 'customised',
    question: 'Do you make customised cakes?',
    answer:
      'Absolutely! Customised creations are our speciality. Whether you have a moodboard, colour palette, cute theme, or specific occasion in mind, we design each cake around your imagination.',
  },
  {
    id: 'bento',
    question: 'Do you accept bento cake orders?',
    answer:
      'Yes! Bento cakes are one of our favourite offerings — individual-sized cakes brimming with personality, custom piping, messages, and ribbon details for intimate celebrations and surprises.',
  },
  {
    id: 'advance-notice',
    question: 'How far in advance should I place my order?',
    answer: BAKERY_CONFIG.editablePlaceholders.leadTime,
    isEditablePlaceholder: true,
  },
  {
    id: 'pinterest-refs',
    question: 'Can I share Pinterest references?',
    answer:
      'Yes, please do! Share your Pinterest pins, sketches, colour swatches, or inspiration images directly with us on WhatsApp and we will discuss how to translate that look into your custom cake.',
  },
  {
    id: 'flavours-pricing',
    question: 'How do I enquire about flavours and pricing?',
    answer: BAKERY_CONFIG.editablePlaceholders.flavoursAndPricing,
    isEditablePlaceholder: true,
  },
  {
    id: 'confirm-order',
    question: 'How do I confirm an order?',
    answer: BAKERY_CONFIG.editablePlaceholders.orderConfirmation,
  },
  {
    id: 'location',
    question: 'Where do you currently operate?',
    answer: BAKERY_CONFIG.operatingLocation.confirmed
      ? `Cake Me Away is a cloud bakery based in ${BAKERY_CONFIG.operatingLocation.confirmedCity}. All orders are pre-order only — message us on WhatsApp to coordinate pickup or availability.`
      : BAKERY_CONFIG.operatingLocation.unconfirmedFaqCopy,
    isEditablePlaceholder: !BAKERY_CONFIG.operatingLocation.confirmed,
  },
];

import { ServiceItem, GalleryItem, ReviewItem } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 'kitchens',
    title: 'Modular Kitchens',
    description: 'Sleek, ergonomic kitchens tailored for premium Indian homes. Choose from functional L-Shaped, U-Shaped, Straight, or luxurious Island layouts with state-of-the-art storage hardware.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800',
    features: [
      'Tailored Layouts: L-Shaped, U-Shaped, Straight & Island',
      'Anti-Scratch Acrylic, Premium Laminate & PU Finishes',
      'Intelligent Soft-Close Tandem Boxes & Lift-Ups',
      'Custom Corner Solutions (Carousels & Magic Corners)',
      '10-Year Material and Hardware Warranty'
    ]
  },
  {
    id: 'wardrobes',
    title: 'Premium Wardrobes',
    description: 'Stylishly spacious wardrobe setups engineered to maximize vertical storage. Fully customizable wardrobes with modern sliding or swing doors to elevate your bedroom’s aesthetic.',
    image: 'https://images.unsplash.com/photo-1558882224-cca166733360?q=80&w=800',
    features: [
      'Custom Sliding & Classic Swing Wardrobes',
      'Bespoke Walk-in Closets with Toughened Glass Doors',
      'Integrated Warm LED Sensor Lighting',
      'Custom Pull-out Trays, Tie-Racks & Jewelry Drawers',
      'Moisture-Resistant Premium Marine Plywood'
    ]
  },
  {
    id: 'bookshelves',
    title: 'Custom Bookshelves',
    description: 'Elegant custom bookshelves designed to display your collections beautifully while fitting perfectly into your living room, study, or master bedroom.',
    image: 'https://images.unsplash.com/photo-1544640808-32ca72ac7f37?q=80&w=800',
    features: [
      'Built-in Floor-to-Ceiling Library Shelves',
      'Modern Floating Minimalist Units',
      'Toughened Glass Display Shutters',
      'Dual-Tone Textured Woodgrain Finishes',
      'Heavy-Load Reinforced Shelf Core'
    ]
  },
  {
    id: 'study-tables',
    title: 'Ergonomic Study Tables',
    description: 'Sleek and functional work-from-home or study stations designed with ergonomic height clearance, wire management, and smart storage setups.',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=800',
    features: [
      'Bespoke Ergonomic Workstations',
      'Concealed Wire management & Power Grommets',
      'Soft-Close Pedestal Drawers & Filing Cabinets',
      'Durable Water-Resistant Matte Overlays',
      'Matching Wall-Mounted Floating Storage'
    ]
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sleek Alabaster Acrylic Modular Kitchen',
    category: 'kitchen',
    image: '/assets/input_file_0.png',
    specs: 'High-Gloss Upper Cabinets, German Lift-Ups',
    price: 'Starting from ₹1,25,000',
    description: 'High-gloss German acrylic shutters with soft-close lift-up cabinetry and custom BWR plywood carcass for moisture protection.'
  },
  {
    id: 'gal-2',
    title: 'Contemporary Taupe & Frost White Kitchen',
    category: 'kitchen',
    image: '/assets/input_file_1.png',
    specs: 'L-Shaped, Dual-Tone Acrylic & Matte Laminate',
    price: 'Starting from ₹1,45,000',
    description: 'Sleek L-shaped dual-tone kitchen featuring modular spice pull-outs, tandem cutlery drawers, and custom chimney integration.'
  },
  {
    id: 'gal-3',
    title: 'Modern Walnut Woodgrain & Tinted Glass Kitchen',
    category: 'kitchen',
    image: '/assets/input_file_2.png',
    specs: 'L-Shaped, Textured Woodgrain & Glass Profile Tops',
    price: 'Starting from ₹1,75,000',
    description: 'Premium modular kitchen with textured woodgrain bottom panels, matte white upper cabinets, glass profile display shutters, and integrated under-cabinet strip lighting.'
  },
  {
    id: 'gal-4',
    title: 'Minimalist Walnut & Ash White Study Station',
    category: 'other',
    image: '/assets/input_file_3.png',
    specs: 'Ergonomic Desk, Wall Backing & Matching Media Console',
    price: 'Starting from ₹45,000',
    description: 'Modern work-from-home study desk integrated with a rich walnut-finish media console, custom filing drawers, and neat hidden wire management.'
  },
  {
    id: 'gal-5',
    title: 'Trisect Tri-Tone Wardrobe with Golden Pulls',
    category: 'wardrobe',
    image: '/assets/input_file_4.png',
    specs: '4-Door Swing, Cream, Beige & Cocoa Matte Laminates',
    price: 'Starting from ₹65,000',
    description: 'Premium floor-to-ceiling swing-door wardrobe featuring modern tri-tone color blocking, golden finish T-bar hardware, and high-capacity internal drawer organizers.'
  },
  {
    id: 'gal-6',
    title: 'Luxury Sliding Profile Wardrobe with Sensor LEDs',
    category: 'wardrobe',
    image: '/assets/input_file_5.png',
    specs: 'Glass-Front Sliding, Toughened Tinted Panels',
    price: 'Starting from ₹95,000',
    description: 'Premium sliding-door wardrobe styled with high-strength black profile tinted glass doors, automated vertical warm LED sensors, and custom velvet-lined organizers.'
  },
  {
    id: 'gal-7',
    title: 'Luxury Herringbone Shaker Kitchen',
    category: 'kitchen',
    image: '/assets/input_file_6.png',
    specs: 'U-Shaped, Shaker-style Panels & Gold Accents',
    price: 'Starting from ₹2,25,000',
    description: 'Classic European shaker-style modular cabinetry finished in soft champagne matte with premium gold handles, marble countertops, and seamless appliance enclosures.'
  }
];

export const reviewsData: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Naven Kumar',
    location: 'West Sagarpur, New Delhi',
    rating: 5,
    date: 'May 2026',
    text: 'Quality of work is 100% worthfull. The end-to-end design guidance for our modular kitchen and swing wardrobes was completed flawlessly. The suggestions given by the owner, who is a former Sleek Kitchen designer, were absolutely spot-on. Absolute value for money!',
    serviceType: 'Modular Kitchen & Wardrobes'
  },
  {
    id: 'rev-2',
    name: 'Kundan Lal',
    location: 'Dayal Park, Delhi',
    rating: 5,
    date: 'June 2026',
    text: 'Best suggestions and complete work on time. The owner did an excellent job planning our U-shaped kitchen. We got highly customized accessories that saved lots of space. Clean aesthetic solutions, no unnecessary hidden charges, and extremely timely execution.',
    serviceType: 'U-Shaped Modular Kitchen'
  },
  {
    id: 'rev-3',
    name: 'Priyanka Sharma',
    location: 'Janakpuri, New Delhi',
    rating: 5,
    date: 'March 2026',
    text: 'Outstanding precision and service! This is a proudly Women-Owned Enterprise, and their eye for detail is unmatched. The customized bookshelf and ergonomic study table they built for my daughter’s room fit the space like a glove. Highly recommended for custom kitchen and wardrobe woodwork.',
    serviceType: 'Custom Bookshelf & Study Table'
  },
  {
    id: 'rev-4',
    name: 'Anil Vasudevan',
    location: 'Dwarka Sec 12, Delhi',
    rating: 5,
    date: 'April 2026',
    text: 'After visiting multiple showrooms, we chose them. Their design expertise is on par with premium Sleek stores but at a far more reasonable price point. Professional rendering, transparent material pricing, and hassle-free assembly on site.',
    serviceType: 'Island Kitchen & Custom Cabinets'
  }
];

export const faqsData = [
  {
    q: 'How does the modular kitchen or wardrobe process work?',
    a: 'We follow a simple 4-step process: 1) Initial consultation & 3D planning where we discuss your layout, materials, and custom storage needs. 2) Accurate site measurements. 3) Precision factory manufacturing using premium BWR (Boiling Water Resistant) plywood. 4) Hassle-free professional site installation in just 10-14 days.'
  },
  {
    q: 'What makes your design expertise unique?',
    a: 'Our founder is a former Senior Kitchen Designer from "Sleek Kitchen by Asian Paints." This brings professional-grade space planning, technical drawer clearances, ergonomic standards, and end-to-end aesthetic coordination that generic carpenters simply cannot offer.'
  },
  {
    q: 'What wood materials and hardware brands do you use?',
    a: 'We use high-density BWR (Boiling Water Resistant) Marine Plywood for all kitchen wet areas to ensure zero swelling. Our premium wardrobes are built with strong commercial-grade boards. All hardware and accessories are sourced from gold-standard brands like Hettich, Blum, Ebco, and Sleek.'
  },
  {
    q: 'Do you offer custom options for smaller layouts or budgets?',
    a: 'Absolutely. We design L-shaped, U-shaped, straight, and island kitchens to match your exact floor area. We can tailor the material selection (such as high-quality laminates instead of high-gloss acrylic) to meet specific budget limits without compromising on structural warranty or strength.'
  },
  {
    q: 'Where is your shop located, and do you serve all of Delhi?',
    a: 'Our registered office is at RZ 3A/217, Dayal Park, West Sagarpur, near Shakuntla Hospital, New Delhi. We deliver and install custom kitchens, wardrobes, and furniture across New Delhi, Gurugram, Noida, and adjacent NCR regions.'
  }
];

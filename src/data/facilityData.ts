export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'products'
  | 'facility'
  | 'why-choose-us'
  | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  pageTitle: string;
  metaDescription: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  suggestedTempNote: string;
  summary: string;
  storageGuidance: string[];
  packagingNote: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  status: 'confirmed' | 'pending';
  description: string;
  managementNote: string;
}

export interface StorageRoom {
  roomNumber: string;
  title: string;
  temperatureRange: string;
  configurationNote: string;
  capacityPlaceholder: string;
  availabilityPlaceholder: string;
}

export interface FacilityPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  areaLabel: string;
  cropPosition?: string;
}

export const BUSINESS_INFO = {
  name: 'AZAD Trading LLC',
  shortName: 'AZAD Trading LLC',
  businessType: 'Commercial Chilled Storage & Cold Storage Facility',
  address: '7CJX+G6 Sharjah, Maleha Street, Industrial Area 17, Sharjah, UAE',
  street: 'Maleha Street',
  district: 'Industrial Area 17',
  emirate: 'Sharjah, United Arab Emirates',
  email: 'info@azazgroup.ae',
  whatsappNumberRaw: '971503557947',
  phoneDisplay: '+971-50-355-7947',
  telephoneDisplay: '065676637',
  operatingHoursTime: '9:00 AM to 5:00 PM',
  operatingHoursDays: 'Monday to Saturday',
  roomCount: 13,
  temperatureRange: '-2°C to +5°C',
  websiteLabel: 'www.azazgroup.ae',
       mapsQueryUrl:
    'https://www.' + 'google.com' + '/maps/search/?api=1&query=' + encodeURIComponent('7CJX+G6 Sharjah, Maleha Street, Industrial Area 17, Sharjah, UAE'),
  mapsEmbedUrl:
    'https://maps.' + 'google.com' + '/maps?q=' + encodeURIComponent('7CJX+G6 Sharjah, Maleha Street, Industrial Area 17, Sharjah, UAE') + '&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const FACILITY_VIDEO = {
  src: '/assets/aistudio/Cold_Store_Video_d3986fed.mp4',
  title: 'AZAD Trading LLC — Facility Operations & Chilled Storage Units',
  note: 'Video walkthrough of chilled storage aisles, pallet racking, insulated cold room doors, and Maleha Street loading operations. Facility operates 13 confirmed cold storage rooms (-2°C to +5°C); contact management for current unit dimensions and availability.',
};

export const FACILITY_PHOTOS: FacilityPhoto[] = [
  {
    id: 'corridor-chilled-aisles',
    src: '/assets/aistudio/Gemini_Generated_Image_osjqp5osjqp5osjq_05018ebd.jpg',
    title: 'Insulated Cold Room Entrance & High-Bay Racking',
    caption:
      'Clean epoxy flooring, heavy-duty insulated sliding doors, and multi-tier palletized storage aisles inside the Sharjah chilled facility.',
    areaLabel: 'Cold Room Corridor & Pallet Aisles',
    cropPosition: '50% 15%',
  },
  {
    id: 'multi-tier-pallet-racks',
    src: '/assets/aistudio/Gemini_Generated_Image_pvkxu2pvkxu2pvkx__2__f6984663.jpg',
    title: 'Multi-Tier Commercial Food Storage Racking',
    caption:
      'Vertical steel pallet racking holding cartoned goods and bulk commercial bags in temperature-regulated chilled rooms (-2°C to +5°C).',
    areaLabel: 'Palletized Food Storage Chambers',
    cropPosition: '50% 18%',
  },
  {
    id: 'strip-curtain-access',
    src: '/assets/aistudio/Gemini_Generated_Image_pvkxu2pvkxu2pvkx__1__493fd7e8.jpg',
    title: 'Thermal Strip Curtain Entry & Packaged Stock Aisles',
    caption:
      'Thermal PVC strip curtains at chamber entrances helping retain stable chilled air during loading and stock movement.',
    areaLabel: 'Chamber Entry & Cartoned Goods',
    cropPosition: '50% 18%',
  },
  {
    id: 'confectionery-dryfruit-aisles',
    src: '/assets/aistudio/Gemini_Generated_Image_pvkxu2pvkxu2pvkx_a17dabc6.jpg',
    title: 'Packaged Confectionery, Sacks & Tub Storage',
    caption:
      'Dedicated aisles accommodating palletized confectionery cartons, commercial food sacks, and sealed food containers.',
    areaLabel: 'Chilled Goods & Confectionery Aisles',
    cropPosition: '50% 18%',
  },
];

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    pageTitle: 'AZAD Trading LLC — Commercial Cold Storage in Sharjah, UAE',
    metaDescription:
      'Commercial chilled storage facility on Maleha Street, Industrial Area 17, Sharjah, UAE. 13 temperature-controlled rooms (-2°C to +5°C).',
  },
  {
    id: 'about',
    label: 'About Us',
    pageTitle: 'About Us | AZAD Trading LLC — Food Storage Warehouse Sharjah',
    metaDescription:
      'Learn about AZAD Trading LLC, a commercial cold storage facility on Maleha Street, Industrial Area 17, Sharjah serving UAE food importers and distributors.',
  },
  {
    id: 'services',
    label: 'Services',
    pageTitle: 'Our Services | Commercial Cold Storage & Chilled Warehousing Sharjah',
    metaDescription:
      'Temperature-controlled chilled storage (-2°C to +5°C) across 13 rooms in Sharjah, plus flexible handling and storage arrangements.',
  },
  {
    id: 'products',
    label: 'Products',
    pageTitle: 'Products We Store | Dry Fruit, Nut & Chocolate Storage in Sharjah & UAE',
    metaDescription:
      'Dedicated chilled storage (-2°C to +5°C) suitable for dry fruits, nuts and kernels, chocolates, confectionery, and packaged food products in Sharjah, UAE.',
  },
  {
    id: 'facility',
    label: 'Facility',
    pageTitle: 'Our Facility | 13 Cold Storage Rooms (-2°C to +5°C) in Sharjah',
    metaDescription:
      'Explore all 13 temperature-controlled chilled storage rooms (-2°C to +5°C), genuine facility photographs, and operations video at Industrial Area 17, Sharjah.',
  },
  {
    id: 'why-choose-us',
    label: 'Why Us',
    pageTitle: 'Why Choose AZAD Trading LLC | Chilled Storage in UAE',
    metaDescription:
      'Strategic Maleha Street Sharjah location, 13 individually regulated rooms (-2°C to +5°C), and direct management coordination.',
  },
  {
    id: 'contact',
    label: 'Contact',
    pageTitle: 'Contact Us & Request Quote | AZAD Trading LLC Sharjah',
    metaDescription:
      'Request a commercial cold storage quotation or contact AZAD Trading LLC on Maleha Street, Industrial Area 17, Sharjah via email (info@azazgroup.ae) or WhatsApp.',
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'dry-fruits',
    name: 'Dry Fruits',
    suggestedTempNote: 'Within -2°C to +5°C range (per product specification)',
    summary:
      'Chilled storage environment designed to help preserve colour, flavour, and shelf stability for commercial consignments of dates, raisins, figs, apricots, and dried fruits.',
    storageGuidance: [
      'Stored in sealed commercial cartons, sacks, or lined food-grade packaging',
      'Room temperature selected within -2°C to +5°C according to customer product requirements',
      'Segregated room placement available subject to active room allocation',
    ],
    packagingNote:
      'Subject to product-specific storage requirements and moisture-barrier packaging provided by the shipper.',
  },
  {
    id: 'nuts-kernels',
    name: 'Nuts and Kernels',
    suggestedTempNote: 'Within -2°C to +5°C range (per product specification)',
    summary:
      'Temperature-controlled chilled chambers suitable for almonds, cashews, pistachios, walnuts, hazelnuts, and raw or roasted edible kernels.',
    storageGuidance: [
      'Chilled holding helps slow natural oil oxidation in warm UAE ambient climates',
      'Accommodates bagged, vacuum-packed, and cartoned commercial lots',
      'Independent room temperature settings from -2°C to +5°C',
    ],
    packagingNote:
      'Subject to product-specific storage requirements and intact commercial packaging.',
  },
  {
    id: 'chocolates-confectionery',
    name: 'Chocolates and Confectionery',
    suggestedTempNote: 'Within -2°C to +5°C range (per product specification)',
    summary:
      'Consistent chilled storage conditions protecting chocolates, cocoa compounds, coated confectionery, and retail sweets from UAE summer heat.',
    storageGuidance: [
      'Maintains steady chilled temperatures set per room within -2°C to +5°C',
      'Helps prevent melting, softening, and heat-related surface damage during transit staging',
      'Suitable for wholesale cartons and palletized retail confectionery',
    ],
    packagingNote:
      'Subject to product-specific storage requirements. Moisture-sealed commercial packaging is advised.',
  },
  {
    id: 'packaged-foods',
    name: 'Packaged Food Products',
    suggestedTempNote: 'Within -2°C to +5°C range (per product specification)',
    summary:
      'Commercial chilled storage for sealed, shelf-sensitive packaged food items, dry culinary ingredients, condiments, and wholesale foodservice supplies.',
    storageGuidance: [
      'Accommodates factory-sealed boxes, tubs, drums, and palletized dry-chilled goods',
      'Multiple rooms allow matching specific chilled temperatures across different consignments',
      'Designed strictly for packaged goods compatible with -2°C to +5°C storage',
    ],
    packagingNote:
      'Subject to product-specific storage requirements and intact factory-sealed commercial packaging.',
  },
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'short-term',
    code: '01',
    title: 'Short-Term Chilled Storage',
    status: 'pending',
    description:
      'Flexible short-duration chilled room allocation for seasonal shipments, port clearance buffers, and temporary wholesale stock.',
    managementNote:
      'Confirm minimum booking period, rate structure, and room availability.',
  },
  {
    id: 'long-term',
    code: '02',
    title: 'Long-Term Chilled Storage',
    status: 'pending',
    description:
      'Dedicated multi-month chilled storage agreements for importers, wholesalers, and food distributors operating across Sharjah and the UAE.',
    managementNote:
      'Contract terms, room assignment, and renewal terms subject to management confirmation.',
  },
  {
    id: 'pallet-based',
    code: '03',
    title: 'Pallet-Based Storage',
    status: 'pending',
    description:
      'Structured pallet-position storage inside steel-racked chilled rooms for standardized commercial consignments.',
    managementNote:
      'Confirm accepted pallet dimensions, stacking limits, and per-pallet availability.',
  },
  {
    id: 'receiving-dispatch',
    code: '04',
    title: 'Goods Receiving and Dispatch',
    status: 'pending',
    description:
      'Scheduled inbound receiving and outbound dispatch coordination at our Industrial Area 17 facility.',
    managementNote:
      'Confirm dispatch gate hours, documentation workflow, and lead-time requirements.',
  },
  {
    id: 'loading-unloading',
    code: '05',
    title: 'Loading and Unloading Assistance',
    status: 'pending',
    description:
      'On-site forklift and warehouse handling support for container devanning and refrigerated truck loading.',
    managementNote:
      'Confirm forklift availability, labour scope, and handling charges prior to booking.',
  },
  {
    id: 'inventory-reporting',
    code: '06',
    title: 'Stock and Inventory Reporting',
    status: 'pending',
    description:
      'Periodic stock movement summaries and batch-level inventory records for stored commercial consignments.',
    managementNote:
      'Confirm reporting format, update frequency, and stock tracking procedure.',
  },
  {
    id: 'custom-arrangements',
    code: '07',
    title: 'Customer-Specific Storage Arrangements',
    status: 'pending',
    description:
      'Tailored single-room dedication or custom temperature setpoints within our -2°C to +5°C operating range for specialized accounts.',
    managementNote:
      'Requires direct review by facility management based on room occupancy.',
  },
];

export const STORAGE_ROOMS: StorageRoom[] = Array.from({ length: 13 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  const tempPresets = [
    '-2°C to +1°C',
    '0°C to +3°C',
    '+2°C to +5°C',
    '-2°C to +5°C (Configurable)',
  ];
  return {
    roomNumber: `Room ${num}`,
    title: `Chilled Storage Chamber ${num}`,
    temperatureRange: tempPresets[idx % tempPresets.length],
    configurationNote: 'Independent room temperature setting within -2°C to +5°C',
    capacityPlaceholder: '',
    availabilityPlaceholder: '',
  };
});

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello AZAD Trading LLC, I would like to enquire about chilled storage availability (-2°C to +5°C) at your Industrial Area 17, Sharjah facility.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumberRaw}?text=${text}`;
}

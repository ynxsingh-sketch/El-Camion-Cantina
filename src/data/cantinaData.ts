export type MenuCategory =
  | 'Tacos'
  | 'Burritos'
  | 'Quesadillas'
  | 'Appetizers'
  | 'Main Dishes'
  | 'Drinks';

export type DietaryTag = 'Vegetarian' | 'Gluten-Free' | 'Spicy';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  dietary?: DietaryTag[];
  servingNote?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
  aspectClass: string;
}

export const RESTAURANT_INFO = {
  name: 'El Camion Cantina',
  cuisine: 'Mexican',
  addressLine1: '194 Avenue A',
  addressLine2: 'New York, NY 10009',
  fullAddress: '194 Avenue A, New York, NY 10009',
  neighborhood: 'East Village, Manhattan',
  phoneDisplay: '+1 212-533-5436',
  phoneHref: 'tel:+12125335436',
  email: 'elcamionnyc194@gmail.com',
  emailHref: 'mailto:elcamionnyc194@gmail.com',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=194+Avenue+A,+New+York,+NY+10009',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=194+Avenue+A,+New+York,+NY+10009',
  hoursStatus: 'Please confirm current hours',
  studioCredit: 'Website concept by MRYNX Web Studio',
  conceptDisclaimer:
    'Proposed website concept by MRYNX Web Studio. Not the official website of El Camion Cantina.',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'Tacos',
  'Burritos',
  'Quesadillas',
  'Appetizers',
  'Main Dishes',
  'Drinks',
];

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_cantina_spread_1798167712829.jpg',
  alt: 'Authentic Mexican cantina spread with handmade corn tacos, charred limes, salsa molcajete, and agave cocktails on a candlelit oak table',
};

export const STORY_IMAGE = {
  src: '/src/assets/images/story_cantina_interior_1798167714137.jpg',
  alt: 'Warm Mexican cantina dining room with terracotta plaster walls, deep forest green booths, amber pendant lights, and backlit agave shelves',
};

export const SAMPLE_MENU_ITEMS: MenuItem[] = [
  // Tacos
  {
    id: 'taco-al-pastor',
    name: 'Tacos al Pastor',
    category: 'Tacos',
    description:
      'Achiote-marinated roasted pork shaved onto warm heirloom corn tortillas with charred pineapple, white onion, cilantro, and salsa roja.',
    price: 16,
    servingNote: 'Order of 3',
    dietary: ['Gluten-Free'],
  },
  {
    id: 'taco-carnitas',
    name: 'Michoacan-Style Carnitas',
    category: 'Tacos',
    description:
      'Slow-braised pork shoulder crisped on the plancha, finished with pickled red onions, salsa verde cruda, and fresh radish.',
    price: 16,
    servingNote: 'Order of 3',
    dietary: ['Gluten-Free'],
  },
  {
    id: 'taco-carne-asada',
    name: 'Carne Asada Street Tacos',
    category: 'Tacos',
    description:
      'Char-grilled skirt steak marinated in citrus and garlic, topped with avocado crema, chopped cilantro, and charred scallion salsa.',
    price: 18,
    servingNote: 'Order of 3',
    dietary: ['Gluten-Free'],
  },
  {
    id: 'taco-hongos',
    name: 'Roasted Maitake & Epazote',
    category: 'Tacos',
    description:
      'Seared wild mushrooms with caramelized shallots, crispy pepitas, and smoky pasilla chili oil on blue corn masa.',
    price: 15,
    servingNote: 'Order of 3',
    dietary: ['Vegetarian', 'Gluten-Free'],
  },

  // Burritos
  {
    id: 'burrito-asada',
    name: 'Avenue A Carne Asada Burrito',
    category: 'Burritos',
    description:
      'Griddled flour tortilla stuffed with grilled skirt steak, slow-simmered black beans, cilantro-lime rice, Oaxaca cheese, and tomatillo salsa.',
    price: 19,
  },
  {
    id: 'burrito-pollo-tinga',
    name: 'Chipotle Chicken Tinga Burrito',
    category: 'Burritos',
    description:
      'Pulled chicken braised in tomato-chipotle adobo with charred corn, pinto beans, crema fresca, and shredded Monterey Jack.',
    price: 17,
    dietary: ['Spicy'],
  },
  {
    id: 'burrito-verdurita',
    name: 'Charred Poblano & Black Bean Burrito',
    category: 'Burritos',
    description:
      'Fire-roasted poblano strips, sweet plantains, seasoned black beans, cilantro rice, avocado, and house salsa verde.',
    price: 16,
    dietary: ['Vegetarian'],
  },

  // Quesadillas
  {
    id: 'quesadilla-flor',
    name: 'Squash Blossom & Quesillo Quesadilla',
    category: 'Quesadillas',
    description:
      'Hand-pressed yellow corn masa folded over stringy Oaxaca cheese, delicate squash blossoms, epazote, and crispy cheese edges.',
    price: 15,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
  {
    id: 'quesadilla-birria',
    name: 'Crispy Beef Birria Quesadilla',
    category: 'Quesadillas',
    description:
      'Slow-braised spiced beef folded into a crisp griddled tortilla with melted chihuahua cheese, served with rich guajillo consomme.',
    price: 18,
  },
  {
    id: 'quesadilla-chorizo',
    name: 'Chorizo & Roasted Potato',
    category: 'Quesadillas',
    description:
      'House-spiced pork chorizo, crispy Yukon potatoes, caramelized onion, and melted Oaxaca cheese with pickled jalapenos.',
    price: 16,
    dietary: ['Spicy'],
  },

  // Appetizers
  {
    id: 'app-guacamole',
    name: 'Molcajete Guacamole & Totopos',
    category: 'Appetizers',
    description:
      'Hand-crushed Hass avocados with serrano chili, white onion, cilantro, and fresh lime, served in volcanic basalt with warm tortilla chips.',
    price: 15,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
  {
    id: 'app-elote',
    name: 'Charred Street Corn (Esquites)',
    category: 'Appetizers',
    description:
      'Fire-blistered sweet corn tossed with lime crema, aged cotija cheese, epazote, and smoky chili piquin.',
    price: 12,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },
  {
    id: 'app-ceviche',
    name: 'Citrus Snapper Aguachile',
    category: 'Appetizers',
    description:
      'Wild red snapper cured in key lime and roasted green chili, layered with English cucumber, red onion, and avocado.',
    price: 18,
    dietary: ['Gluten-Free', 'Spicy'],
  },

  // Main Dishes
  {
    id: 'main-mole-negro',
    name: 'Chicken in Oaxacan Mole Negro',
    category: 'Main Dishes',
    description:
      'Half heritage chicken braised under a rich, toasted-chili and dark chocolate mole sauce with sesame seeds and warm corn tortillas.',
    price: 27,
    dietary: ['Gluten-Free'],
  },
  {
    id: 'main-short-rib',
    name: 'Braised Beef Short Rib Enchiladas',
    category: 'Main Dishes',
    description:
      'Three corn tortillas rolled with tender guajillo-braised short rib, topped with roasted tomatillo sauce, queso fresco, and crema.',
    price: 26,
    dietary: ['Gluten-Free'],
  },
  {
    id: 'main-chile-relleno',
    name: 'Stuffed Poblano Chile Relleno',
    category: 'Main Dishes',
    description:
      'Charred poblano pepper filled with spiced quinoa, roasted mushrooms, sweet corn, and queso panela over warm roasted tomato broth.',
    price: 22,
    dietary: ['Vegetarian', 'Gluten-Free'],
  },

  // Drinks
  {
    id: 'drink-mezcal-margarita',
    name: 'Smoked Mezcal Cantina Margarita',
    category: 'Drinks',
    description:
      'Artisanal Espadin mezcal, fresh key lime juice, organic agave nectar, and ancho-salt rim over hand-cut ice.',
    price: 17,
  },
  {
    id: 'drink-paloma',
    name: 'East Village Ruby Paloma',
    category: 'Drinks',
    description:
      'Blanco tequila, fresh-pressed Texas ruby grapefruit, lime, rosemary sprig, and crisp mineral fizz.',
    price: 16,
  },
  {
    id: 'drink-hibiscus-agua',
    name: 'Jamaica & Lime Agua Fresca',
    category: 'Drinks',
    description:
      'Zero-proof cold-steeped dried hibiscus blossoms brightened with fresh lime and lightly sweetened cane sugar.',
    price: 7,
    servingNote: 'Zero-Proof',
  },
  {
    id: 'drink-horchata',
    name: 'Toasted Cinnamon Horchata',
    category: 'Drinks',
    description:
      'House-blended soaked rice milk infused with Mexican canela cinnamon and vanilla bean, served chilled over ice.',
    price: 7,
    servingNote: 'Zero-Proof',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-tacos',
    src: '/src/assets/images/gallery_tacos_al_pastor_1798167713316.jpg',
    alt: 'Three handmade heirloom corn tacos topped with al pastor, carnitas, cilantro, diced white onion, charred pineapple, and radish slices',
    title: 'Heirloom Masa Tacos',
    category: 'Tacos',
    caption: 'Al pastor with charred pineapple and Michoacan carnitas on freshly pressed corn tortillas.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-burrito',
    src: '/src/assets/images/gallery_burrito_plate_1798167713314.jpg',
    alt: 'Grilled carne asada burrito sliced diagonally showing tender steak, black beans, cilantro rice, and melted Oaxaca cheese with tomatillo salsa',
    title: 'Carne Asada Burrito',
    category: 'Burritos',
    caption: 'Griddled carne asada wrapped with black beans, cilantro rice, and melted Oaxaca cheese.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-quesadilla',
    src: '/src/assets/images/gallery_quesadilla_molcajete_1798167714223.jpg',
    alt: 'Golden corn masa quesadillas with crispy cheese edges next to fresh guacamole served in a volcanic basalt molcajete with tortilla chips',
    title: 'Quesadillas & Molcajete Guacamole',
    category: 'Quesadillas & Starters',
    caption: 'Crisp-edged corn masa quesadillas served alongside hand-crushed guacamole in basalt.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-drinks',
    src: '/src/assets/images/gallery_agave_drinks_1798167715281.jpg',
    alt: 'Smoked mezcal margarita with chili-salt rim and ruby grapefruit paloma cocktail on a dark slate cantina bar',
    title: 'Agave Cocktails',
    category: 'Drinks',
    caption: 'Smoked Espadin mezcal margarita and fresh ruby grapefruit paloma poured at the bar.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-spread',
    src: '/src/assets/images/hero_cantina_spread_1798167712829.jpg',
    alt: 'Candlelit cantina dining table spread with street tacos, roasted salsas, charred limes, and agave cocktails',
    title: 'Evening Cantina Spread',
    category: 'Main Dishes & Table',
    caption: 'Shared plates, roasted table salsas, and candlelit hospitality on Avenue A.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'photo-interior',
    src: '/src/assets/images/story_cantina_interior_1798167714137.jpg',
    alt: 'Intimate East Village Mexican cantina dining room with warm terracotta walls, green leather booths, and glowing bar shelves',
    title: 'The Dining Room',
    category: 'Atmosphere',
    caption: 'Terracotta plaster, deep forest leather banquettes, and warm amber evening light.',
    aspectClass: 'aspect-[4/3]',
  },
];

export interface StateData {
  id: string;
  name: string;
  description: string;
  places: { name: string; description: string }[];
  food: { name: string; type: 'veg' | 'non-veg' | 'both'; description: string }[];
  culturalNorms: string[];
  dos: string[];
  donts: string[];
  greetings: string;
  clothing: string;
  image: string;
}

export const statesData: StateData[] = [
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    description: 'Land of kings with magnificent forts, vibrant culture, and desert landscapes.',
    places: [
      { name: 'Jaipur (Pink City)', description: 'Historic capital with Amber Fort, City Palace, and Hawa Mahal' },
      { name: 'Udaipur', description: 'City of Lakes with stunning palaces and romantic settings' },
      { name: 'Jaisalmer', description: 'Golden city in the Thar Desert with sand dunes and camel safaris' },
    ],
    food: [
      { name: 'Dal Baati Churma', type: 'veg', description: 'Traditional wheat balls with lentils and sweet churma' },
      { name: 'Laal Maas', type: 'non-veg', description: 'Spicy mutton curry' },
      { name: 'Ghevar', type: 'veg', description: 'Sweet disc-shaped dessert soaked in sugar syrup' },
    ],
    culturalNorms: [
      'Highly respectful culture with strong emphasis on hospitality',
      'Traditional dress (colorful turbans and sarees) is common',
      'Conservative society in rural areas',
    ],
    dos: [
      'Accept tea/chai when offered - it\'s a sign of hospitality',
      'Remove shoes before entering temples and homes',
      'Dress modestly, especially when visiting religious sites',
      'Use right hand for eating and greeting',
    ],
    donts: [
      'Don\'t refuse food offered by hosts - take at least a small portion',
      'Avoid public displays of affection',
      'Don\'t photograph people without permission',
      'Avoid wearing leather items in temples',
    ],
    greetings: 'Namaste (with hands joined) or Ram Ram Bhai/Behn',
    clothing: 'Colorful traditional attire - men wear turbans, women wear ghagra-choli or sarees',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    description: 'Home to Mumbai, Bollywood, and a blend of modern and traditional culture.',
    places: [
      { name: 'Mumbai', description: 'Financial capital with Gateway of India, Marine Drive, and vibrant nightlife' },
      { name: 'Pune', description: 'Cultural and educational hub with historic sites' },
      { name: 'Ajanta & Ellora Caves', description: 'UNESCO World Heritage rock-cut cave temples' },
    ],
    food: [
      { name: 'Vada Pav', type: 'veg', description: 'Potato fritter in a bun - Mumbai\'s street food staple' },
      { name: 'Puran Poli', type: 'veg', description: 'Sweet flatbread stuffed with lentils and jaggery' },
      { name: 'Kolhapuri Mutton', type: 'non-veg', description: 'Spicy mutton curry from Kolhapur region' },
    ],
    culturalNorms: [
      'Fast-paced, cosmopolitan culture in Mumbai',
      'Mix of traditional and modern values',
      'Strong emphasis on festivals like Ganesh Chaturthi',
    ],
    dos: [
      'Be prepared for crowds and fast pace in Mumbai',
      'Try local street food from established vendors',
      'Learn basic Marathi greetings',
      'Respect queues and public spaces',
    ],
    donts: [
      'Avoid littering - keep cities clean',
      'Don\'t be late for business meetings',
      'Avoid discussing sensitive political topics',
      'Don\'t underestimate traffic time',
    ],
    greetings: 'Namaste or Hello (English is widely spoken)',
    clothing: 'Western wear is common in cities, traditional wear for festivals',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    description: 'Tech hub and cultural center with ancient temples and modern IT cities.',
    places: [
      { name: 'Bangalore', description: 'Silicon Valley of India with gardens and modern infrastructure' },
      { name: 'Mysore', description: 'Palace city known for silk sarees and sandalwood' },
      { name: 'Hampi', description: 'UNESCO site with ancient ruins and temple complexes' },
    ],
    food: [
      { name: 'Masala Dosa', type: 'veg', description: 'Crispy rice crepe with spiced potato filling' },
      { name: 'Bisi Bele Bath', type: 'veg', description: 'Rice dish with lentils and vegetables' },
      { name: 'Chicken Chettinad', type: 'non-veg', description: 'Spicy chicken curry from South India' },
    ],
    culturalNorms: [
      'Educated, cosmopolitan population in Bangalore',
      'Strong coffee culture',
      'Respect for traditional arts and classical music',
    ],
    dos: [
      'Try filter coffee - it\'s a cultural experience',
      'Visit temples early morning for peaceful atmosphere',
      'Learn basic Kannada phrases',
      'Respect tech industry work culture',
    ],
    donts: [
      'Don\'t expect North Indian food to be the same',
      'Avoid comparisons between cities',
      'Don\'t assume everyone speaks Hindi',
      'Don\'t litter in garden city Bangalore',
    ],
    greetings: 'Namaskara (Kannada) or Namaste',
    clothing: 'Casual western wear in cities, traditional for cultural events',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'delhi',
    name: 'Delhi',
    description: 'Capital city with rich history, diverse culture, and political significance.',
    places: [
      { name: 'Red Fort', description: 'Historic Mughal fort and UNESCO World Heritage Site' },
      { name: 'India Gate', description: 'War memorial and iconic landmark' },
      { name: 'Qutub Minar', description: 'Tallest brick minaret in the world' },
    ],
    food: [
      { name: 'Chole Bhature', type: 'veg', description: 'Spicy chickpeas with fried bread' },
      { name: 'Butter Chicken', type: 'non-veg', description: 'Creamy tomato-based chicken curry' },
      { name: 'Paranthas', type: 'both', description: 'Stuffed flatbreads with various fillings' },
    ],
    culturalNorms: [
      'Mix of multiple cultures from across India',
      'Fast-paced political and administrative center',
      'Strong emphasis on education and career',
    ],
    dos: [
      'Use metro for efficient travel',
      'Try street food in established markets',
      'Respect security checks at monuments',
      'Learn about India\'s political system',
    ],
    donts: [
      'Don\'t travel alone late at night in isolated areas',
      'Avoid discussing politics in professional settings',
      'Don\'t expect punctuality in social settings',
      'Don\'t assume all areas are equally safe',
    ],
    greetings: 'Namaste or Hello (multilingual city)',
    clothing: 'Western and traditional wear both common',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'kerala',
    name: 'Kerala',
    description: 'God\'s Own Country with backwaters, beaches, and unique culture.',
    places: [
      { name: 'Alleppey Backwaters', description: 'Network of canals and lagoons with houseboat stays' },
      { name: 'Munnar', description: 'Hill station with tea plantations and cool climate' },
      { name: 'Kochi', description: 'Historic port city with colonial architecture' },
    ],
    food: [
      { name: 'Appam with Stew', type: 'both', description: 'Rice pancake with coconut milk curry' },
      { name: 'Sadya', type: 'veg', description: 'Traditional feast served on banana leaf' },
      { name: 'Fish Curry', type: 'non-veg', description: 'Coconut-based fish curry' },
    ],
    culturalNorms: [
      'High literacy rate and progressive society',
      'Strong Communist political presence',
      'Matrilineal traditions in some communities',
    ],
    dos: [
      'Try authentic Kerala cuisine',
      'Respect local customs in temples',
      'Experience traditional Kathakali dance',
      'Book houseboats in advance',
    ],
    donts: [
      'Don\'t assume all South Indians are the same',
      'Avoid beef in Hindu-majority areas',
      'Don\'t litter in pristine backwaters',
      'Don\'t skip ayurvedic experiences',
    ],
    greetings: 'Namaskaram (Malayalam)',
    clothing: 'Mundu (dhoti) for men, saree for women traditionally',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'westbengal',
    name: 'West Bengal',
    description: 'Land of literature, art, and the vibrant city of Kolkata.',
    places: [
      { name: 'Kolkata', description: 'Cultural capital with Victoria Memorial and Howrah Bridge' },
      { name: 'Darjeeling', description: 'Hill station famous for tea gardens and Himalayan views' },
      { name: 'Sundarbans', description: 'Mangrove forest and tiger reserve' },
    ],
    food: [
      { name: 'Rosogolla', type: 'veg', description: 'Sweet cheese balls in sugar syrup' },
      { name: 'Machher Jhol', type: 'non-veg', description: 'Bengali fish curry' },
      { name: 'Mishti Doi', type: 'veg', description: 'Sweet yogurt dessert' },
    ],
    culturalNorms: [
      'Strong emphasis on literature and arts',
      'Intellectually vibrant society',
      'Love for football and Durga Puja',
    ],
    dos: [
      'Attend Durga Puja if visiting in October',
      'Try street food and sweets',
      'Visit bookstores in College Street',
      'Learn about Rabindranath Tagore',
    ],
    donts: [
      'Don\'t criticize Bengali culture or literature',
      'Avoid comparing with other states',
      'Don\'t expect spicy food like North India',
      'Don\'t miss cultural performances',
    ],
    greetings: 'Nomoshkar (Bengali)',
    clothing: 'Saree for women, kurta-pajama for men traditionally',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'tamilnadu',
    name: 'Tamil Nadu',
    description: 'Ancient temples, classical arts, and rich cultural heritage.',
    places: [
      { name: 'Chennai', description: 'Capital city with Marina Beach and temples' },
      { name: 'Madurai', description: 'Temple city with magnificent Meenakshi Temple' },
      { name: 'Mahabalipuram', description: 'UNESCO site with rock-cut sculptures' },
    ],
    food: [
      { name: 'Idli Sambhar', type: 'veg', description: 'Steamed rice cakes with lentil soup' },
      { name: 'Chettinad Chicken', type: 'non-veg', description: 'Spicy chicken from Chettinad region' },
      { name: 'Payasam', type: 'veg', description: 'Sweet rice pudding dessert' },
    ],
    culturalNorms: [
      'Strong Tamil language pride',
      'Classical music and dance traditions',
      'Temple culture integral to daily life',
    ],
    dos: [
      'Visit temples in traditional attire',
      'Try authentic South Indian breakfast',
      'Respect Tamil language and culture',
      'Experience Bharatanatyam dance',
    ],
    donts: [
      'Don\'t assume Hindi is widely spoken',
      'Avoid wearing shorts in temples',
      'Don\'t compare with other South Indian states',
      'Don\'t skip temple architecture appreciation',
    ],
    greetings: 'Vanakkam (Tamil)',
    clothing: 'Saree for women, veshti (dhoti) for men',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'gujarat',
    name: 'Gujarat',
    description: 'Land of Gandhi with vibrant culture and business acumen.',
    places: [
      { name: 'Ahmedabad', description: 'First UNESCO World Heritage City of India' },
      { name: 'Rann of Kutch', description: 'White salt desert with cultural festival' },
      { name: 'Somnath', description: 'One of the twelve Jyotirlinga temples' },
    ],
    food: [
      { name: 'Dhokla', type: 'veg', description: 'Steamed fermented rice and chickpea cake' },
      { name: 'Thepla', type: 'veg', description: 'Spiced flatbread perfect for travel' },
      { name: 'Undhiyu', type: 'veg', description: 'Mixed vegetable curry cooked upside down' },
    ],
    culturalNorms: [
      'Predominantly vegetarian state',
      'Strong business and entrepreneurial culture',
      'Alcohol prohibition in the state',
    ],
    dos: [
      'Try Gujarati thali for authentic experience',
      'Respect vegetarian culture',
      'Visit during Navratri for garba dance',
      'Learn about Gandhi\'s birthplace',
    ],
    donts: [
      'Don\'t expect alcohol in restaurants',
      'Avoid offering non-veg food',
      'Don\'t miss the cultural festivals',
      'Don\'t underestimate the sweet tooth here',
    ],
    greetings: 'Kem cho? (How are you in Gujarati)',
    clothing: 'Colorful traditional wear, especially during festivals',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'uttarpradesh',
    name: 'Uttar Pradesh',
    description: 'Home to Taj Mahal and multiple UNESCO World Heritage Sites.',
    places: [
      { name: 'Agra', description: 'City of Taj Mahal and Agra Fort' },
      { name: 'Varanasi', description: 'Spiritual capital on banks of Ganges' },
      { name: 'Lucknow', description: 'City of Nawabs with rich Mughal heritage' },
    ],
    food: [
      { name: 'Kebabs', type: 'non-veg', description: 'Various types of grilled meat preparations' },
      { name: 'Pani Puri', type: 'veg', description: 'Crispy hollow balls with spiced water' },
      { name: 'Lucknowi Biryani', type: 'non-veg', description: 'Aromatic rice with meat' },
    ],
    culturalNorms: [
      'Mix of Hindu and Muslim traditions',
      'Rich Mughal cultural influence',
      'Highly populated and diverse',
    ],
    dos: [
      'Visit Taj Mahal at sunrise for best experience',
      'Respect religious diversity',
      'Try Lucknowi cuisine',
      'Experience Ganga Aarti in Varanasi',
    ],
    donts: [
      'Don\'t photograph at religious sites without permission',
      'Avoid discussing religion in public',
      'Don\'t expect Western amenities everywhere',
      'Don\'t touch people with your feet',
    ],
    greetings: 'Namaste or Adaab (Muslim greeting)',
    clothing: 'Mix of traditional and modern wear',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'goa',
    name: 'Goa',
    description: 'Beach paradise with Portuguese heritage and laid-back culture.',
    places: [
      { name: 'North Goa Beaches', description: 'Baga, Calangute, and Anjuna beaches with nightlife' },
      { name: 'South Goa Beaches', description: 'Palolem and Agonda for peaceful retreat' },
      { name: 'Old Goa', description: 'Portuguese churches and colonial architecture' },
    ],
    food: [
      { name: 'Fish Curry Rice', type: 'non-veg', description: 'Goan staple with coconut-based curry' },
      { name: 'Vindaloo', type: 'non-veg', description: 'Spicy pork curry' },
      { name: 'Bebinca', type: 'veg', description: 'Layered coconut dessert' },
    ],
    culturalNorms: [
      'Relaxed, beach-oriented lifestyle',
      'Portuguese cultural influence',
      'Liberal and tourist-friendly',
    ],
    dos: [
      'Enjoy beach life and water sports',
      'Try local Goan cuisine',
      'Visit churches and temples',
      'Respect local communities',
    ],
    donts: [
      'Don\'t expect it to be like rest of India',
      'Avoid excessive drinking in public',
      'Don\'t litter on beaches',
      'Don\'t assume everything is cheap',
    ],
    greetings: 'Hello or Namaste (English widely spoken)',
    clothing: 'Casual beach wear acceptable',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMGluZGlhfGVufDF8fHx8MTc2ODA0MTM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

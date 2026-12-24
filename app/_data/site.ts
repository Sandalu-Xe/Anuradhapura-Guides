export type Place = {
  slug: string;
  name: string;
  image: string;
  tag: string;
  time: string;
  era: string;
  intro: string;
  detail: string;
  highlight: string;
  tips: string[];
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/places", label: "Places" },
  { href: "/stay", label: "Stay" },
  { href: "/packages", label: "Packages" },
  { href: "/contact", label: "Contact Us" },
];

export const greenVillageHomestay = {
  name: "Green Village Anuradhapura",
  tagline: "A peaceful family homestay & local gateway to the ancient capital",
  host: "Gunarathna (Local teacher & highest-reviewed Airbnb guide)",
  rating: "4.97",
  reviewsCount: "20+ years experience",
  websiteUrl: "https://greenvillagehomestay.com/",
  stayUrl: "https://greenvillagehomestay.com/stay",
  airbnbUrl: "https://www.airbnb.com/rooms/13886001",
  location: "Thalawa, near Anuradhapura, Sri Lanka",
  description:
    "Rest in a private, air-conditioned guest room with your own bathroom, peaceful garden, and veranda. Join the family kitchen for authentic Sri Lankan home-cooked meals, and experience the sacred city with Gunarathna's personal guidance.",
  amenities: [
    "Up to 4 guests (2 beds)",
    "Private ensuite bathroom",
    "Air conditioning",
    "Serene garden & veranda",
    "Home-cooked traditional meals",
    "Free private parking",
  ],
};

export const places: Place[] = [
  {
    slug: "ruwanweliseya",
    name: "Ruwanweliseya Stupa",
    image: "/places/ruwanweliseya.jpg",
    tag: "Sacred Landmark · 2nd Century BCE",
    time: "45–60 min",
    era: "2nd century BCE (King Dutugemunu)",
    intro:
      "King Dutugemunu built this white stupa in the 2nd century BCE. It is believed to hold relics of the Buddha.",
    detail:
      "Ruwanweliseya is a centre of worship in Anuradhapura. A wall of 344 life-sized elephant sculptures surrounds the stupa.",
    highlight:
      "Walking the paved terrace barefoot as the great white dome rises above the elephant wall.",
    tips: [
      "Visit near sunrise or evening",
      "Walk clockwise around the stupa",
      "Wear white or modest temple attire",
    ],
  },
  {
    slug: "jaya-sri-maha-bodhi",
    name: "Jaya Sri Maha Bodhi",
    image: "/places/sri-maha-bodhi.jpg",
    tag: "Sacred Bodhi Tree · Planted 288 BCE",
    time: "45 min",
    era: "Planted 288 BCE (Sanghamitta Theri)",
    intro:
      "This sacred fig grew from a cutting of the Bodhi tree in India. It was planted here in 288 BCE.",
    detail:
      "Sanghamitta Theri brought the cutting to Sri Lanka. People have cared for the tree for over 2,300 years. Visitors still bring flowers and incense for worship.",
    highlight:
      "The gentle morning puja and the rustle of sacred leaves beneath golden railings.",
    tips: [
      "Arrive early for morning prayers (puja)",
      "Remove headwear and footwear",
      "Keep voices low near worshippers",
    ],
  },
  {
    slug: "jetavanaramaya",
    name: "Jetavanaramaya Stupa",
    image: "/places/jetavanaramaya.jpg",
    tag: "Ancient Engineering · 3rd Century CE",
    time: "45–60 min",
    era: "3rd century CE (King Mahasena)",
    intro:
      "King Mahasena built this brick stupa in the 3rd century CE. It was once one of the tallest structures in the world.",
    detail:
      "The stupa contains over 90 million clay bricks. Thousands of monks once lived and studied here. Explore the ruins and the museum on site.",
    highlight:
      "Standing at the base and taking in the immense engineering feat of 90+ million ancient bricks.",
    tips: [
      "Visit the on-site archaeological museum",
      "Bring a hat or umbrella for open grounds",
      "Examine the ancient brick masonry up close",
    ],
  },
  {
    slug: "isurumuniya",
    name: "Isurumuniya Rock Temple",
    image: "/places/isurumuniya.jpg",
    tag: "Rock Temple & Carvings · 3rd Century BCE",
    time: "45–60 min",
    era: "3rd century BCE (King Devanampiya Tissa)",
    intro:
      "This granite temple dates to the 3rd century BCE. It is best known for the Isurumuniya Lovers carving.",
    detail:
      "The temple stands beside Tissa Wewa reservoir. Look for carvings of the Lovers, elephants by the lotus pond, and the royal family.",
    highlight:
      "The famous 'Isurumuniya Lovers' carving and the breezy view from the top of the rock over Tissa Wewa.",
    tips: [
      "Climb the gentle steps to the upper rock terrace",
      "Visit the small sculpture gallery museum",
      "Pair with views of Tissa Wewa reservoir",
    ],
  },
  {
    slug: "abhayagiri-vihara",
    name: "Abhayagiri Vihara",
    image: "/places/abhayagiri.jpg",
    tag: "Monastic Complex · 1st Century BCE",
    time: "60 min",
    era: "1st century BCE (King Valagamba)",
    intro:
      "Abhayagiri was a major Buddhist monastery. Its grounds include a stupa, twin bathing ponds, and a carved moonstone.",
    detail:
      "About 5,000 monks from across Asia once studied here. See the Samadhi Buddha statue and the Kuttam Pokuna bathing pools. A moonstone is a carved stone at the foot of a stairway.",
    highlight:
      "The intricate moonstone carving and the serene reflection of trees in the twin ponds of Kuttam Pokuna.",
    tips: [
      "See the masterpiece moonstone at the Queen's Palace",
      "Visit the Kuttam Pokuna twin ponds",
      "Explore the adjacent Samadhi Buddha statue",
    ],
  },
  {
    slug: "thuparamaya",
    name: "Thuparamaya Stupa",
    image: "/places/thuparamaya.jpg",
    tag: "First Stupa in Sri Lanka · 3rd Century BCE",
    time: "30–45 min",
    era: "3rd century BCE (King Devanampiya Tissa)",
    intro:
      "Thuparamaya is believed to be Sri Lanka’s first stupa. It dates to the 3rd century BCE and is said to hold a relic of the Buddha.",
    detail:
      "The stupa was built after the arrival of Mahinda Thera. Rings of granite pillars once supported a vatadage, a circular shelter over the stupa.",
    highlight:
      "The concentric rings of slender stone pillars encircling the white bell-shaped stupa.",
    tips: [
      "Observe the curved stone pillar tops designed for ancient roof rafters",
      "Walk quietly along the circular stone terrace",
      "Quiet and peaceful throughout the afternoon",
    ],
  },
  {
    slug: "lankarama",
    name: "Lankarama Stupa",
    image: "/places/lankarama.jpg",
    tag: "Ancient Vatadage · 1st Century BCE",
    time: "30–40 min",
    era: "1st century BCE (King Valagamba)",
    intro:
      "Lankarama is a small stupa near Abhayagiri. Stone pillars surround the white dome.",
    detail:
      "King Valagamba built Lankarama. The pillars once held a vatadage, a circular shelter that covered the stupa.",
    highlight:
      "The circular symmetry of ancient carved stone monoliths standing on an elevated granite platform.",
    tips: [
      "Take time to view the stone steps and guard stones",
      "A peaceful spot away from large tour crowds",
      "Excellent morning photography light",
    ],
  },
  {
    slug: "mihintale",
    name: "Mihintale Sacred Hill",
    image: "/places/mihintale.jpg",
    tag: "Birthplace of Buddhism · 247 BCE",
    time: "2–3 hrs",
    era: "3rd century BCE (Monk Mahinda & King Devanampiya Tissa)",
    intro:
      "Mihintale is considered the birthplace of Buddhism in Sri Lanka. Follow ancient stone steps to the temples on the hilltop.",
    detail:
      "Tradition says the monk Mahinda met King Devanampiya Tissa here in 247 BCE. See the Ambasthala and Mahaseya stupas. Climb Aradhana Gala (Meditation Rock) or visit the Kaludiya Pokuna pond below.",
    highlight:
      "Sunset from Aradhana Gala ('Meditation Rock') looking over the northern plains, and the tranquility of Kaludiya Pokuna.",
    tips: [
      "Climb Aradhana Gala for panoramic views",
      "Visit Ambasthala Dagoba & Mahaseya Dagoba",
      "Explore tranquil Kaludiya Pokuna at the base",
      "Carry water for the stone steps",
    ],
  },
  {
    slug: "wilpattu",
    name: "Wilpattu National Park",
    image: "/places/wilpattu.jpg",
    tag: "Wild North-West · Natural Villus",
    time: "8:30 AM to 2:30 PM (6 hrs)",
    era: "Natural Wilderness",
    intro:
      "Wilpattu is Sri Lanka’s largest national park. It is known for villus, natural lakes with sandy shores.",
    detail:
      "Explore forest tracks and lakes by private safari jeep. Your driver looks for signs of leopards, sloth bears, elephants, and native birds.",
    highlight:
      "The anticipation of approaching a natural sand-rimmed villu lake and spotting wildlife in their undisturbed habitat.",
    tips: [
      "Half-day tour scheduled from 8:30 AM to 2:30 PM",
      "Private 4x4 Safari Jeep available for $180",
      "Park entrance per person: $30",
    ],
  },
];

export const reviews = [
  {
    quote:
      "The history never felt like a lecture. Every stop became a story, and we always had time to slow down and take it in.",
    name: "Elena & Mark",
    place: "United Kingdom",
    journey: "Ancient Places Anuradhapura",
  },
  {
    quote:
      "From the dress-code tips to finding the quietest time at the Bodhi tree, the local insight changed our entire experience.",
    name: "Sophie L.",
    place: "France",
    journey: "Ancient Places Anuradhapura",
  },
  {
    quote:
      "Mihintale and Wilpattu safari with our guide was the highlight of our Sri Lanka journey. Beautifully paced.",
    name: "Noah & Mia",
    place: "Australia",
    journey: "Wilpattu Tourism Safari",
  },
  {
    quote:
      "We travelled with our parents and the day was adapted around them with care. We saw everything without feeling hurried.",
    name: "Priya S.",
    place: "Singapore",
    journey: "Ancient Place Mihintale",
  },
];

export function getPlace(slug: string) {
  return places.find((place) => place.slug === slug);
}

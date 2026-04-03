import { Project } from "./types";

// Demo data used when Sanity CMS is not configured
export const demoProjects: Project[] = [
  {
    _id: "1",
    title: "Prestige Horizon",
    slug: { current: "prestige-horizon" },
    location: "Bandra West, Mumbai",
    description:
      "An iconic residential tower offering panoramic sea views and world-class amenities. Prestige Horizon redefines luxury living with its contemporary architecture, expansive floor plans, and curated lifestyle experiences. Every residence is designed to maximize natural light and ventilation, with floor-to-ceiling windows framing breathtaking vistas of the Arabian Sea.",
    status: "live",
    price: "3.5 Cr onwards",
    size: "1850 - 4200 sq.ft",
    type: "Luxury Apartments",
    amenities: [
      { _key: "1", name: "Infinity Pool", icon: "pool" },
      { _key: "2", name: "Fitness Center", icon: "fitness" },
      { _key: "3", name: "Landscaped Gardens", icon: "garden" },
      { _key: "4", name: "Clubhouse", icon: "club" },
      { _key: "5", name: "Kids Play Area", icon: "kids" },
      { _key: "6", name: "24/7 Security", icon: "security" },
      { _key: "7", name: "Concierge Service", icon: "concierge" },
      { _key: "8", name: "Rooftop Lounge", icon: "lounge" },
      { _key: "9", name: "Yoga Deck", icon: "yoga" },
      { _key: "10", name: "EV Charging", icon: "ev" },
      { _key: "11", name: "Smart Home", icon: "smart" },
      { _key: "12", name: "Spa & Sauna", icon: "spa" },
    ],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d72.83!3d19.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzAwLjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1",
  },
  {
    _id: "2",
    title: "Prestige Skyline",
    slug: { current: "prestige-skyline" },
    location: "Worli, Mumbai",
    description:
      "Rising above the city skyline, Prestige Skyline offers an unparalleled living experience with its striking architecture and premium finishes. Located in the heart of Worli, residents enjoy proximity to business districts, entertainment hubs, and cultural landmarks while retreating to a sanctuary of calm and sophistication.",
    status: "live",
    price: "4.2 Cr onwards",
    size: "2100 - 5500 sq.ft",
    type: "Premium Residences",
    amenities: [
      { _key: "1", name: "Sky Lounge", icon: "lounge" },
      { _key: "2", name: "Private Theater", icon: "theater" },
      { _key: "3", name: "Infinity Pool", icon: "pool" },
      { _key: "4", name: "Business Center", icon: "business" },
      { _key: "5", name: "Jogging Track", icon: "jogging" },
      { _key: "6", name: "Tennis Court", icon: "tennis" },
    ],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d72.82!3d19.01!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzAwLjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1",
  },
  {
    _id: "3",
    title: "Prestige Verdant",
    slug: { current: "prestige-verdant" },
    location: "Powai, Mumbai",
    description:
      "Nestled amidst lush greenery near Powai Lake, Prestige Verdant is a nature-inspired residential enclave that harmonizes modern living with ecological consciousness. The development features verdant courtyards, tree-lined promenades, and sustainable design elements that create a refreshing urban oasis.",
    status: "live",
    price: "2.8 Cr onwards",
    size: "1450 - 3800 sq.ft",
    type: "Eco-Luxury Homes",
    amenities: [
      { _key: "1", name: "Organic Garden", icon: "garden" },
      { _key: "2", name: "Swimming Pool", icon: "pool" },
      { _key: "3", name: "Meditation Zone", icon: "yoga" },
      { _key: "4", name: "Solar Powered", icon: "ev" },
      { _key: "5", name: "Rain Harvesting", icon: "smart" },
      { _key: "6", name: "Sports Complex", icon: "fitness" },
    ],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.5!2d72.90!3d19.12!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzAwLjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1",
  },
  {
    _id: "4",
    title: "Prestige Marina Bay",
    slug: { current: "prestige-marina-bay" },
    location: "Juhu, Mumbai",
    description:
      "Experience waterfront luxury at its finest. Prestige Marina Bay offers exclusive residences with private balconies overlooking the bay. With world-class dining, retail, and wellness facilities at your doorstep, this is where luxury meets lifestyle in the most coveted address of Mumbai.",
    status: "upcoming",
    price: "5.5 Cr onwards",
    size: "2800 - 6500 sq.ft",
    type: "Ultra Luxury",
    amenities: [
      { _key: "1", name: "Private Marina", icon: "pool" },
      { _key: "2", name: "Helipad", icon: "concierge" },
      { _key: "3", name: "Wine Cellar", icon: "lounge" },
      { _key: "4", name: "Golf Simulator", icon: "fitness" },
      { _key: "5", name: "Art Gallery", icon: "theater" },
      { _key: "6", name: "Valet Parking", icon: "security" },
    ],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.0!2d72.82!3d19.10!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzAwLjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1",
  },
  {
    _id: "5",
    title: "Prestige Heritage",
    slug: { current: "prestige-heritage" },
    location: "Colaba, Mumbai",
    description:
      "A tribute to timeless elegance, Prestige Heritage blends colonial charm with contemporary luxury in the historic heart of South Mumbai. Each residence features bespoke interiors, Italian marble finishes, and heritage-inspired architectural details that pay homage to the neighborhood's storied past.",
    status: "live",
    price: "6.8 Cr onwards",
    size: "3200 - 7000 sq.ft",
    type: "Heritage Luxury",
    amenities: [
      { _key: "1", name: "Heritage Library", icon: "theater" },
      { _key: "2", name: "Cigar Lounge", icon: "lounge" },
      { _key: "3", name: "Butler Service", icon: "concierge" },
      { _key: "4", name: "Wine Tasting Room", icon: "club" },
      { _key: "5", name: "Private Garden", icon: "garden" },
      { _key: "6", name: "Chauffeur Service", icon: "security" },
    ],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.0!2d72.83!3d18.92!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzAwLjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1",
  },
  {
    _id: "6",
    title: "Prestige Pinnacle",
    slug: { current: "prestige-pinnacle" },
    location: "Lower Parel, Mumbai",
    description:
      "The crown jewel of urban living, Prestige Pinnacle stands as the tallest residential tower in the precinct. Offering 360-degree views of the cityscape, each residence is a masterpiece of design and engineering, with smart home technology and sustainable building practices woven into every detail.",
    status: "upcoming",
    price: "4.8 Cr onwards",
    size: "2400 - 5200 sq.ft",
    type: "Sky Residences",
    amenities: [
      { _key: "1", name: "Observatory Deck", icon: "lounge" },
      { _key: "2", name: "Lap Pool", icon: "pool" },
      { _key: "3", name: "Co-Working Space", icon: "business" },
      { _key: "4", name: "Pet Park", icon: "garden" },
      { _key: "5", name: "Squash Court", icon: "tennis" },
      { _key: "6", name: "Mini Theater", icon: "theater" },
    ],
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.0!2d72.83!3d19.00!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzAwLjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1",
  },
];

// Placeholder images using gradient backgrounds (no external dependencies)
export const placeholderImages = {
  hero: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%231a1a2e'/%3E%3Cstop offset='50%25' style='stop-color:%230a0a0f'/%3E%3Cstop offset='100%25' style='stop-color:%23c9a96e'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='1920' height='1080' fill='url(%23g)'/%3E%3C/svg%3E",
  project: (index: number) => {
    const colors = [
      ["1a1a2e", "16213e"],
      ["0f3460", "1a1a2e"],
      ["533483", "1a1a2e"],
      ["2c3e50", "1a1a2e"],
      ["1a1a2e", "c9a96e"],
      ["0a0a0f", "1a1a2e"],
    ];
    const [c1, c2] = colors[index % colors.length];
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23${c1}'/%3E%3Cstop offset='100%25' style='stop-color:%23${c2}'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23g)'/%3E%3Ctext x='400' y='300' font-family='serif' font-size='24' fill='%23c9a96e' text-anchor='middle' dominant-baseline='middle'%3EProject Image%3C/text%3E%3C/svg%3E`;
  },
};

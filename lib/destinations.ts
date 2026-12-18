
export interface Destination {
  id: number;
  city: string;
  country: string;
  region: string;
  price: number;
  rating: number;
  days: number;
  image: string;
  tag: string;
  description: string;
  itinerary: string[];
}

export const destinations: Destination[] = [
  {
    id: 1,
    city: "Bali",
    country: "Indonesia",
    region: "Asia",
    price: 899,
    rating: 4.9,
    days: 7,
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=85",
    tag: "Beach escape",
    description:
      "Discover tropical beaches, green rice terraces and peaceful temples in beautiful Bali.",
    itinerary: [
      "Arrival and sunset at Seminyak Beach",
      "Explore Ubud and its rice terraces",
      "Visit a traditional Balinese temple",
      "Free day for the island beaches",
    ],
  },
  {
    id: 2,
    city: "Paris",
    country: "France",
    region: "Europe",
    price: 1199,
    rating: 4.8,
    days: 5,
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=85",
    tag: "City break",
    description:
      "Enjoy romantic streets, world-famous art, charming cafés and iconic Parisian views.",
    itinerary: [
      "Walk around the Eiffel Tower",
      "Explore the Louvre area",
      "Discover Montmartre",
      "Seine river walk and local cafés",
    ],
  },
  {
    id: 3,
    city: "Kyoto",
    country: "Japan",
    region: "Asia",
    price: 1099,
    rating: 4.9,
    days: 6,
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85",
    tag: "Culture",
    description:
      "Experience timeless Japanese culture, beautiful gardens and historic streets.",
    itinerary: [
      "Visit Fushimi Inari Shrine",
      "Explore Arashiyama bamboo grove",
      "Discover Gion district",
      "Traditional gardens and tea experience",
    ],
  },
  {
    id: 4,
    city: "Santorini",
    country: "Greece",
    region: "Europe",
    price: 1299,
    rating: 4.8,
    days: 6,
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=85",
    tag: "Island life",
    description:
      "Relax among whitewashed villages, blue domes and unforgettable Aegean sunsets.",
    itinerary: [
      "Explore Oia village",
      "Relax by the caldera",
      "Discover Fira",
      "Boat trip around the island",
    ],
  },
  {
    id: 5,
    city: "Dubai",
    country: "UAE",
    region: "Asia",
    price: 999,
    rating: 4.7,
    days: 4,
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
    tag: "Modern city",
    description:
      "See spectacular architecture, lively markets and unforgettable desert landscapes.",
    itinerary: [
      "Visit Downtown Dubai",
      "Explore old Dubai and the souks",
      "Desert safari experience",
      "Beach and Marina walk",
    ],
  },
  {
    id: 6,
    city: "Rome",
    country: "Italy",
    region: "Europe",
    price: 949,
    rating: 4.8,
    days: 5,
    image:
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=85",
    tag: "History",
    description:
      "Travel through centuries of history, art and authentic Italian food.",
    itinerary: [
      "Visit the Colosseum area",
      "Explore the Vatican museums",
      "Walk through historic Rome",
      "Taste local Italian cuisine",
    ],
  },
  {
    id: 7,
    city: "New York",
    country: "USA",
    region: "America",
    price: 1499,
    rating: 4.7,
    days: 6,
    image:
      "https://images.unsplash.com/photo-1496588152823-86ff7695e68f?auto=format&fit=crop&w=1200&q=85",
    tag: "Big city",
    description:
      "Discover famous city landmarks, creative neighbourhoods and world-class culture.",
    itinerary: [
      "Explore Central Park",
      "Visit Times Square",
      "Walk the Brooklyn Bridge",
      "Discover museums and neighbourhoods",
    ],
  },
  {
    id: 8,
    city: "Maldives",
    country: "Maldives",
    region: "Asia",
    price: 1799,
    rating: 5.0,
    days: 7,
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85",
    tag: "Luxury stay",
    description:
      "Enjoy clear turquoise water, peaceful islands and a relaxing tropical escape.",
    itinerary: [
      "Arrive at your island resort",
      "Snorkelling and lagoon day",
      "Sunset cruise",
      "Relax and enjoy the beach",
    ],
  },
  {
    id: 9,
    city: "Barcelona",
    country: "Spain",
    region: "Europe",
    price: 899,
    rating: 4.6,
    days: 5,
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=85",
    tag: "Architecture",
    description:
      "Enjoy colourful architecture, Mediterranean beaches and lively local culture.",
    itinerary: [
      "Explore Sagrada Família",
      "Walk through the Gothic Quarter",
      "Visit Park Güell",
      "Relax by Barceloneta beach",
    ],
  },
  {
    id: 10,
    city: "Istanbul",
    country: "Türkiye",
    region: "Asia",
    price: 699,
    rating: 4.8,
    days: 4,
    image:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=85",
    tag: "City & culture",
    description:
      "Explore a unique city connecting continents, rich in history and flavour.",
    itinerary: [
      "Visit Hagia Sophia area",
      "Explore the Grand Bazaar",
      "Take a Bosphorus ferry",
      "Discover local food and streets",
    ],
  },
  {
    id: 11,
    city: "Swiss Alps",
    country: "Switzerland",
    region: "Europe",
    price: 1599,
    rating: 4.9,
    days: 7,
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=85",
    tag: "Mountain air",
    description:
      "Take in dramatic mountain views, alpine villages and beautiful nature trails.",
    itinerary: [
      "Explore an alpine village",
      "Mountain railway experience",
      "Scenic lake walk",
      "Free day for mountain views",
    ],
  },
  {
    id: 12,
    city: "Machu Picchu",
    country: "Peru",
    region: "America",
    price: 1899,
    rating: 4.9,
    days: 8,
    image:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=85",
    tag: "Adventure",
    description:
      "Discover breathtaking mountain scenery and one of the world's great historic sites.",
    itinerary: [
      "Arrive in Cusco",
      "Explore the Sacred Valley",
      "Visit Machu Picchu",
      "Discover local culture",
    ],
  },
];

export function getDestinationById(id: string) {
  return destinations.find(
    (destination) => String(destination.id) === id
  );
}

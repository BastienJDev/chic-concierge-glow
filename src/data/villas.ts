import villa1 from "@/assets/villa-1.jpg";
import villa2 from "@/assets/villa-2.jpg";
import villa3 from "@/assets/villa-3.jpg";
import villa4 from "@/assets/villa-4.jpg";
import villa5 from "@/assets/villa-5.jpg";
import villa6 from "@/assets/villa-6.jpg";

export interface Supplement {
  id: string;
  label: string;
  pricePerNight: number;
  description: string;
}

export interface Villa {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  image: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  pricePerNight: number;
  features: string[];
  supplements: Supplement[];
}

export const supplements: Supplement[] = [
  {
    id: "breakfast",
    label: "Petit-déjeuner",
    pricePerNight: 25,
    description: "Petit-déjeuner continental livré chaque matin",
  },
  {
    id: "lunch",
    label: "Déjeuner",
    pricePerNight: 40,
    description: "Déjeuner préparé par un chef local",
  },
  {
    id: "cleaning",
    label: "Ménage quotidien",
    pricePerNight: 60,
    description: "Service de ménage quotidien complet",
  },
];

export const villas: Villa[] = [
  {
    id: "mas-des-oliviers",
    name: "Mas des Oliviers",
    description: "Villa provençale authentique avec piscine à débordement et vue panoramique sur les collines.",
    longDescription: "Nichée au cœur de La Motte, cette bastide en pierre de taille offre un cadre d'exception. La piscine à débordement surplombe les collines du Var, offrant un panorama à couper le souffle. Chaque pièce a été décorée avec soin, mêlant authenticité provençale et confort moderne.",
    image: villa1,
    guests: 10,
    bedrooms: 5,
    bathrooms: 3,
    pricePerNight: 450,
    features: ["Piscine à débordement", "Vue panoramique", "Jardin paysager", "Terrasse", "Barbecue", "Climatisation", "Wi-Fi", "Parking privé"],
    supplements,
  },
  {
    id: "villa-azur",
    name: "Villa Azur",
    description: "Villa contemporaine avec vue mer, terrasse spacieuse et piscine privée.",
    longDescription: "La Villa Azur incarne l'élégance méditerranéenne. Sa terrasse offre une vue imprenable sur la mer, tandis que son architecture contemporaine épurée crée un environnement de détente absolu. Un lieu idéal pour des vacances en famille ou entre amis.",
    image: villa2,
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    pricePerNight: 550,
    features: ["Vue mer", "Piscine privée", "Terrasse panoramique", "Cuisine équipée", "Climatisation", "Wi-Fi", "Salle de sport", "Parking"],
    supplements,
  },
  {
    id: "le-mas-lavande",
    name: "Le Mas Lavande",
    description: "Mas provençal de charme entouré de lavande, idéal pour une escapade romantique.",
    longDescription: "Le Mas Lavande est un havre de paix où le temps semble suspendu. Entouré de champs de lavande et de vieux chênes, ce mas restauré avec goût vous plonge dans l'art de vivre provençal. Parfait pour les couples en quête d'authenticité et de sérénité.",
    image: villa3,
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    pricePerNight: 280,
    features: ["Jardin de lavande", "Coin repas extérieur", "Cheminée", "Cuisine provençale", "Wi-Fi", "Parking", "Vélos à disposition"],
    supplements,
  },
  {
    id: "villa-moderne",
    name: "Villa Contemporaine",
    description: "Architecture moderne avec grandes baies vitrées, piscine design et jardin d'oliviers.",
    longDescription: "Cette villa d'architecte se distingue par ses lignes épurées et ses immenses baies vitrées qui effacent la frontière entre intérieur et extérieur. La piscine à effet miroir et le jardin minimaliste créent un écrin de modernité au cœur de la Provence.",
    image: villa4,
    guests: 12,
    bedrooms: 6,
    bathrooms: 4,
    pricePerNight: 680,
    features: ["Architecture contemporaine", "Piscine miroir", "Domotique", "Home cinéma", "Cave à vin", "Climatisation", "Wi-Fi haut débit", "Garage"],
    supplements,
  },
  {
    id: "bastide-doree",
    name: "La Bastide Dorée",
    description: "Bastide traditionnelle avec piscine chauffée, cyprès et terrasse ombragée.",
    longDescription: "La Bastide Dorée est un trésor d'authenticité. Ses murs en pierre dorée, sa piscine chauffée et son jardin méditerranéen composent un tableau idyllique. La terrasse couverte invite aux longues soirées d'été en famille.",
    image: villa5,
    guests: 8,
    bedrooms: 4,
    bathrooms: 2,
    pricePerNight: 380,
    features: ["Piscine chauffée", "Terrasse ombragée", "Jardin méditerranéen", "Barbecue", "Pétanque", "Climatisation", "Wi-Fi", "Parking"],
    supplements,
  },
  {
    id: "domaine-des-vignes",
    name: "Domaine des Vignes",
    description: "Propriété d'exception avec vue sur les vignobles, piscine privée et terrasse panoramique.",
    longDescription: "Perchée sur les hauteurs, le Domaine des Vignes offre un panorama exceptionnel sur les vignobles et les collines du Var. Cette propriété de prestige allie le charme de la pierre provençale au luxe contemporain pour un séjour d'exception.",
    image: villa6,
    guests: 14,
    bedrooms: 7,
    bathrooms: 5,
    pricePerNight: 850,
    features: ["Vue vignobles", "Piscine privée", "Terrasse panoramique", "Court de tennis", "Cave à vin", "Personnel de maison", "Wi-Fi", "Hélipad"],
    supplements,
  },
];

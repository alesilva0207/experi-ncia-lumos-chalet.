
import { Room } from './types';

/** 
 * CONFIGURAÇÃO GERAL DA POUSADA
 */
export const POUSADA_CONFIG = {
  name: "Chalé Lumos Experience",
  whatsappNumber: "5541999030142", 
  address: "Rua Demétrio Elias Djazi, 100, Guaratuba - PR",
  currency: "R$",
  instagramUrl: "https://www.instagram.com/lumos_xcwb/",
  logoUrl: "https://i.ibb.co/LzN2LpL/lumos-logo.png",
  slogan: "Onde cada noite é uma aventura mágica.",
  policies: [
    "Check-in: 14:00 - 20:00",
    "Check-out: até as 11:00",
    "Não é permitido fumar dentro dos chalés",
    "Aceitamos pets de pequeno porte (consultar taxa)"
  ]
};

/**
 * LISTA DE ACOMODAÇÕES
 */
export const ROOMS: Room[] = [
  {
    id: "1",
    name: "Chalé Master Lumos",
    description: "Nossa acomodação premium. Conta com ofurô privativo, lareira ecológica e uma vista deslumbrante para o pôr do sol. Perfeito para casais em busca de romance e magia.",
    pricePerNight: 450,
    maxGuests: 2,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: ["Ofurô Privativo", "Lareira", "Ar Condicionado", "Wi-Fi 5G", "Cafeteira Nespresso"],
    cleaningFee: 80
  },
  {
    id: "2",
    name: "Chalé Experience Família",
    description: "Espaço amplo com dois ambientes, cozinha completa e área externa com rede. Ideal para criar memórias inesquecíveis com quem você ama.",
    pricePerNight: 650,
    maxGuests: 4,
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: ["Cozinha Completa", "Churrasqueira", "Smart TV 50\"", "Rede de Descanso", "Estacionamento"],
    cleaningFee: 120
  },
  {
    id: "3",
    name: "Suíte Canaã",
    description: "Um refúgio aconchegante e prático. Ideal para quem quer aproveitar as praias de Guaratuba e ter um sono tranquilo em uma cama queen size de alta qualidade.",
    pricePerNight: 280,
    maxGuests: 2,
    images: [
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80"
    ],
    amenities: ["Cama Queen", "Frigobar Retrô", "Wi-Fi", "Ar Condicionado", "Blackout"],
    cleaningFee: 50
  }
];

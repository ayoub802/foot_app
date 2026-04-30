import type {
  CategoryData,
  Leader,
  Match,
  SoccerPitchData,
} from "@/modules/data";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Basketball01Icon,
  Dumbbell03Icon,
  FootballIcon,
  SurfboardIcon,
  TennisBallIcon,
  IdeaIcon,
  LockerIcon,
  TennisRacketIcon,
} from "@hugeicons/core-free-icons";
import { IoShirtOutline } from "react-icons/io5";
import { LuCircleParking } from "react-icons/lu";
import { ShowerHead } from "lucide-react";

export const PITCHES = [
  {
    id: 1,
    name: "City Foot 5 - Oasis",
    image:
      "https://cdn.rents.ma/storage/listinglarge/football/football-for-rent_67dc9376cab21.webp",
    images: [
      "https://cdn.rents.ma/storage/listinglarge/football/football-for-rent_67dc9376cab21.webp",
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-casablanca-hay-mohammadi-2.jpg",
      "https://ylahkim.com/wp-content/uploads/2024/12/terrains-de-foot-de-proximite-2-scaled-1.jpg.webp",
    ],
    price: 300,
    address: "Rte de l'Oasis, Casablanca",
    rating: 4.7,
    latitude: 33.5731,
    longitude: -7.6054,
    description:
      "Modern 5-a-side football pitch with excellent lighting and professional synthetic turf. Perfect for evening matches with friends or competitive games.",
    type: "5-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "08:00",
      "09:00",
      "10:00",
      "11:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
      "22:00",
    ],
    amenities: ["Lighting", "Parking", "Changing Rooms", "Water Fountain"],
    phone: "+212 522 123 456",
    isAvailable: true,
    bookingUrl: "https://cityfoot5.ma/booking/oasis",
  },
  {
    id: 2,
    name: "City Foot 5 - Californie",
    image:
      "https://images.openai.com/thumbnails/url/hwi0L3icu1mUUVJSUGylr5-al1xUWVCSmqJbkpRnoJdeXJJYkpmsl5yfq5-Zm5ieWmxfaAuUsXL0S7F0Tw4sd480KAn3KvZKyskw9g8qciwpMcnySvE3KnbOs_DMKCzIyrIMy_NPDw8Nd0nLdixwqiz3KQpJKjNVKwYA2R0p-g",
    images: [
      "https://images.openai.com/thumbnails/url/hwi0L3icu1mUUVJSUGylr5-al1xUWVCSmqJbkpRnoJdeXJJYkpmsl5yfq5-Zm5ieWmxfaAuUsXL0S7F0Tw4sd480KAn3KvZKyskw9g8qciwpMcnySvE3KnbOs_DMKCzIyrIMy_NPDw8Nd0nLdixwqiz3KQpJKjNVKwYA2R0p-g",
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-meknes-4.jpg",
    ],
    price: 300,
    address: "Quartier Californie",
    rating: 4.7,
    latitude: 33.5892,
    longitude: -7.6128,
    description:
      "Premium football facility in the heart of Californie district. Features top-quality synthetic grass and modern amenities for the ultimate football experience.",
    type: "5-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "09:00",
      "10:00",
      "11:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ],
    amenities: [
      "Lighting",
      "Showers",
      "Parking",
      "Cafeteria",
      "Equipment Rental",
    ],
    phone: "+212 522 234 567",
    isAvailable: true,
    bookingUrl: "https://cityfoot5.ma/booking/californie",
  },
  {
    id: 3,
    name: "Atlantique Football Club",
    image:
      "https://i0.wp.com/kawowo.com/wp-content/uploads/2023/01/Morocco-sports-facilities-3.jpg?fit=780%2C520&ssl=1",
    images: [
      "https://i0.wp.com/kawowo.com/wp-content/uploads/2023/01/Morocco-sports-facilities-3.jpg?fit=780%2C520&ssl=1",
      "https://domosportsgrass.com/sites/default/files/p009/2023-02/2023%20-%20MA%20-%20Bentayeb%20%284%29_web_H1000px_tiny_0.jpg",
    ],
    price: 250,
    address: "Ain Diab, Casablanca",
    rating: 4.6,
    latitude: 33.5688,
    longitude: -7.6765,
    description:
      "Beachside football club offering multiple pitch sizes with ocean views. Perfect for tournaments and casual games alike.",
    type: "7-a-side" as const,
    surface: "grass" as const,
    availableHours: [
      "08:00",
      "09:00",
      "10:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
    ],
    amenities: ["Ocean View", "Parking", "Changing Rooms", "Restaurant"],
    phone: "+212 522 345 678",
    isAvailable: true,
  },
  {
    id: 4,
    name: "Complexe Sportif Zenata",
    image:
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-casablanca-hay-mohammadi-2.jpg",
    images: [
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-casablanca-hay-mohammadi-2.jpg",
      "https://soccer.wsbsport.com/wp-content/uploads/2018/11/foot-five-4-500x500.jpg",
    ],
    price: 280,
    address: "Aïn Sebaâ",
    rating: 4.5,
    latitude: 33.6047,
    longitude: -7.5439,
    description:
      "Large sports complex with multiple football pitches and comprehensive facilities. Ideal for team training and matches.",
    type: "11-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "07:00",
      "08:00",
      "09:00",
      "10:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ],
    amenities: ["Lighting", "Showers", "Parking", "First Aid", "Gym Access"],
    isAvailable: true,
  },
  {
    id: 5,
    name: "Olympe Mini Foot",
    image:
      "https://ylahkim.com/wp-content/uploads/2024/12/terrains-de-foot-de-proximite-2-scaled-1.jpg.webp",
    images: [
      "https://ylahkim.com/wp-content/uploads/2024/12/terrains-de-foot-de-proximite-2-scaled-1.jpg.webp",
      "https://ylahkim.com/wp-content/uploads/2024/12/terrains-de-foot-de-proximite-1-scaled-1.jpg.webp",
    ],
    price: 220,
    address: "Aïn Sebaâ",
    rating: 4.4,
    latitude: 33.6012,
    longitude: -7.5502,
    description:
      "Compact and affordable mini football pitches perfect for quick games and training sessions. Family-friendly environment.",
    type: "5-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "09:00",
      "10:00",
      "11:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
    ],
    amenities: ["Lighting", "Parking", "Snack Bar"],
    phone: "+212 522 456 789",
    isAvailable: true,
  },
  {
    id: 6,
    name: "Ginga Foot Casablanca",
    image:
      "https://ylahkim.com/wp-content/uploads/2024/12/terrains-de-foot-de-proximite-1-scaled-1.jpg.webp",
    images: [
      "https://ylahkim.com/wp-content/uploads/2024/12/terrains-de-foot-de-proximite-1-scaled-1.jpg.webp",
      "https://cdn.rents.ma/storage/listinglarge/football/football-for-rent_67dc941456429.webp",
    ],
    price: 240,
    address: "Dar-el-Beida",
    rating: 4.3,
    latitude: 33.5394,
    longitude: -7.4056,
    description:
      "Brazilian-style football academy with focus on technique and skill development. Great for improving your game.",
    type: "5-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "08:00",
      "09:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ],
    amenities: ["Coaching Available", "Equipment Rental", "Changing Rooms"],
    isAvailable: true,
  },
  {
    id: 7,
    name: "Casa Soccer Foot",
    image:
      "https://cdn.rents.ma/storage/listinglarge/football/football-for-rent_67dc941456429.webp",
    images: [
      "https://cdn.rents.ma/storage/listinglarge/football/football-for-rent_67dc941456429.webp",
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-ouled-ziane-1.jpg",
    ],
    price: 230,
    address: "Route de l'Oasis",
    rating: 4.4,
    latitude: 33.5756,
    longitude: -7.6089,
    description:
      "Well-maintained football pitch with excellent drainage system. Suitable for all weather conditions.",
    type: "7-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "10:00",
      "11:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ],
    amenities: ["All-Weather", "Lighting", "Parking"],
    phone: "+212 522 567 890",
    isAvailable: true,
  },
  {
    id: 8,
    name: "Etoile Football Academy",
    image:
      "https://soccer.wsbsport.com/wp-content/uploads/2018/11/foot-five-4-500x500.jpg",
    images: [
      "https://soccer.wsbsport.com/wp-content/uploads/2018/11/foot-five-4-500x500.jpg",
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-stade-honneur_mekns.jpg",
    ],
    price: 200,
    address: "Sidi Maarouf",
    rating: 4.2,
    latitude: 33.5138,
    longitude: -7.6516,
    description:
      "Professional football academy with training programs for all ages. Budget-friendly rates for recreational play.",
    type: "5-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "07:00",
      "08:00",
      "09:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
      "22:00",
    ],
    amenities: [
      "Academy Training",
      "Youth Programs",
      "Parking",
      "Changing Rooms",
    ],
    isAvailable: true,
  },
  {
    id: 9,
    name: "Terrain Bachkou",
    image:
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-ouled-ziane-1.jpg",
    images: [
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-ouled-ziane-1.jpg",
    ],
    price: 180,
    address: "Hay Mohammadi",
    rating: 4.1,
    latitude: 33.5556,
    longitude: -7.6678,
    description:
      "Community football pitch offering affordable rates for local players. Basic facilities but great atmosphere.",
    type: "7-a-side" as const,
    surface: "hardcourt" as const,
    availableHours: [
      "08:00",
      "09:00",
      "10:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
    ],
    amenities: ["Community Access", "Basic Lighting"],
    isAvailable: true,
  },
  {
    id: 10,
    name: "Terrain Habib Zemrani",
    image:
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-stade-honneur_mekns.jpg",
    images: [
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-stade-honneur_mekns.jpg",
    ],
    price: 190,
    address: "Ain Sebaâ",
    rating: 4.0,
    latitude: 33.6098,
    longitude: -7.5389,
    description:
      "Traditional football ground with authentic grass pitch. Perfect for those who prefer natural playing surfaces.",
    type: "11-a-side" as const,
    surface: "grass" as const,
    availableHours: ["08:00", "09:00", "15:00", "16:00", "17:00", "18:00"],
    amenities: ["Natural Grass", "Traditional Setting"],
    isAvailable: false,
  },
  {
    id: 11,
    name: "City Soccer 5",
    image:
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-casablanca-hay-mohammadi-2.jpg",
    images: [
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-casablanca-hay-mohammadi-2.jpg",
      "https://domosportsgrass.com/sites/default/files/p009/2023-02/2023%20-%20MA%20-%20Bentayeb%20%284%29_web_H1000px_tiny_0.jpg",
    ],
    price: 210,
    address: "Oasis",
    rating: 4.3,
    latitude: 33.5778,
    longitude: -7.6023,
    description:
      "Modern 5-a-side facility with high-quality synthetic turf and professional goal posts. Great for competitive matches.",
    type: "5-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "09:00",
      "10:00",
      "11:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ],
    amenities: ["Professional Goals", "Lighting", "Scoreboard"],
    phone: "+212 522 678 901",
    isAvailable: true,
  },
  {
    id: 12,
    name: "Campus Sport",
    image:
      "https://domosportsgrass.com/sites/default/files/p009/2023-02/2023%20-%20MA%20-%20Bentayeb%20%284%29_web_H1000px_tiny_0.jpg",
    images: [
      "https://domosportsgrass.com/sites/default/files/p009/2023-02/2023%20-%20MA%20-%20Bentayeb%20%284%29_web_H1000px_tiny_0.jpg",
      "https://media.coliseum-online.com/2025/06/Coliseum-GSVA-News-Six-stadiums-for-Womens-Africa-Cup-of-Nations-in-Morocco.webp",
    ],
    price: 220,
    address: "Maarif",
    rating: 4.2,
    latitude: 33.5892,
    longitude: -7.6261,
    description:
      "University-affiliated sports complex with multiple pitches and student-friendly rates. Modern facilities and equipment.",
    type: "7-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "08:00",
      "09:00",
      "10:00",
      "11:00",
      "14:00",
      "15:00",
      "16:00",
      "17:00",
      "18:00",
    ],
    amenities: [
      "Student Discounts",
      "Multiple Pitches",
      "Study Areas",
      "Cafeteria",
    ],
    isAvailable: true,
  },
  {
    id: 13,
    name: "Green Sports Park",
    image:
      "https://media.coliseum-online.com/2025/06/Coliseum-GSVA-News-Six-stadiums-for-Womens-Africa-Cup-of-Nations-in-Morocco.webp",
    images: [
      "https://media.coliseum-online.com/2025/06/Coliseum-GSVA-News-Six-stadiums-for-Womens-Africa-Cup-of-Nations-in-Morocco.webp",
    ],
    price: 200,
    address: "Bouskoura",
    rating: 4.3,
    latitude: 33.4668,
    longitude: -7.652,
    description:
      "Eco-friendly sports park with sustainable facilities and beautiful green surroundings. Perfect for nature-loving footballers.",
    type: "11-a-side" as const,
    surface: "grass" as const,
    availableHours: [
      "07:00",
      "08:00",
      "09:00",
      "16:00",
      "17:00",
      "18:00",
      "19:00",
    ],
    amenities: ["Eco-Friendly", "Nature Setting", "Picnic Areas"],
    isAvailable: true,
  },
  {
    id: 14,
    name: "Complexe Raja‑Oasis",
    image:
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-meknes-4.jpg",
    images: [
      "https://tecnovia.pt/wp-content/uploads/2018/02/construmos-meknes-4.jpg",
    ],
    price: 0,
    address: "Oasis Blvd",
    rating: 4.5,
    latitude: 33.5745,
    longitude: -7.6012,
    description:
      "Free community football complex sponsored by Raja Club. Open access for all community members with basic facilities.",
    type: "7-a-side" as const,
    surface: "synthetic" as const,
    availableHours: ["06:00", "07:00", "08:00", "17:00", "18:00", "19:00"],
    amenities: ["Free Access", "Community Programs", "Youth Training"],
    isAvailable: true,
  },
  {
    id: 15,
    name: "Terrain Derb Milan",
    image:
      "https://cdn.rents.ma/storage/listinglarge/football/football-for-rent_67dc9c9c3df85.webp",
    images: [
      "https://cdn.rents.ma/storage/listinglarge/football/football-for-rent_67dc9c9c3df85.webp",
    ],
    price: 170,
    address: "Derb Milan",
    rating: 4.0,
    latitude: 33.5334,
    longitude: -7.6789,
    description:
      "Neighborhood football pitch with affordable rates and friendly local community. Perfect for casual games with friends.",
    type: "5-a-side" as const,
    surface: "hardcourt" as const,
    availableHours: ["15:00", "16:00", "17:00", "18:00", "19:00", "20:00"],
    amenities: ["Neighborhood Access", "Affordable Rates"],
    isAvailable: true,
  },
  {
    id: 16,
    name: "Terrain Ain Diab",
    image:
      "https://cdn.rents.ma/storage/listinglarge/football/football-for-rent_67dc9c9c99646.webp",
    images: [
      "https://cdn.rents.ma/storage/listinglarge/football/football-for-rent_67dc9c9c99646.webp",
    ],
    price: 250,
    address: "Ain Diab",
    rating: 4.4,
    latitude: 33.5701,
    longitude: -7.6778,
    description:
      "Coastal football pitch with sea breeze and premium facilities. Popular among tourists and locals alike.",
    type: "7-a-side" as const,
    surface: "synthetic" as const,
    availableHours: [
      "08:00",
      "09:00",
      "10:00",
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
    ],
    amenities: ["Sea View", "Premium Facilities", "Tourist Friendly"],
    phone: "+212 522 789 012",
    isAvailable: true,
  },
  {
    id: 17,
    name: "MiroFoot Soccer Academy",
    image:
      "https://images.openai.com/thumbnails/url/sg6G33icu1mUUVJSUGylr5-al1xUWVCSmqJbkpRnoJdeXJJYkpmsl5yfq5-Zm5ieWmxfaAuUsXL0S7F0Tw7K83ULKCgLCPNyLkl2KjcKNa-orKooiA-KKvDIdDL3zig1cq30zzLPLMyv8HUqC4pyDnY0LbQwKzBXKwYA4gUpnQ",
    images: [
      "https://images.openai.com/thumbnails/url/sg6G33icu1mUUVJSUGylr5-al1xUWVCSmqJbkpRnoJdeXJJYkpmsl5yfq5-Zm5ieWmxfaAuUsXL0S7F0Tw7K83ULKCgLCPNyLkl2KjcKNa-orKooiA-KKvDIdDL3zig1cq30zzLPLMyv8HUqC4pyDnY0LbQwKzBXKwYA4gUpnQ",
    ],
    price: 210,
    address: "Sidi Maarouf",
    rating: 4.2,
    latitude: 33.5125,
    longitude: -7.6489,
    description:
      "Professional soccer academy with certified coaches and structured training programs. Excellent for skill development.",
    type: "5-a-side" as const,
    surface: "synthetic" as const,
    availableHours: ["16:00", "17:00", "18:00", "19:00", "20:00", "21:00"],
    amenities: ["Certified Coaches", "Training Programs", "Youth Academy"],
    phone: "+212 522 890 123",
    isAvailable: true,
    bookingUrl: "https://mirofoot.ma/booking",
  },
] as const;

export const languageRegion = [
  {
    id: 1,
    code: "en",
    name: "English",
    region: "United States",
    selected: true,
  },
  {
    id: 2,
    code: "fr",
    name: "Français",
    region: "France",
    selected: false,
  },
  {
    id: 3,
    code: "it",
    name: "Italiano",
    region: "Italia",
    selected: false,
  },
  {
    id: 4,
    code: "es",
    name: "Español",
    region: "España",
    selected: false,
  },
  {
    id: 5,
    code: "de",
    name: "Deutsch",
    region: "Deutschland",
    selected: false,
  },
  {
    id: 6,
    code: "ar",
    name: "Arabic",
    region: "Morocco",
    selected: false,
  },
] as const;

export const LIVE_MATCHES: Match[] = [
  {
    id: "live-1",
    homeTeam: {
      id: "real-madrid",
      name: "Real Madrid",
      shortName: "RMA",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Real-Madrid-Logo.png",
    },
    awayTeam: {
      id: "barcelona",
      name: "FC Barcelona",
      shortName: "BAR",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Barcelona-Logo.png",
    },
    date: "07.04.2025",
    time: "15:45",
    stadium: "Santiago Bernabéu",
    league: {
      name: "La Liga",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/La-Liga-Logo.png",
    },
    status: "live",
    score: {
      home: 2,
      away: 1,
    },
  },
  {
    id: "live-2",
    homeTeam: {
      id: "manchester-united",
      name: "Manchester United",
      shortName: "MUN",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Manchester-United-Logo.png",
    },
    awayTeam: {
      id: "liverpool",
      name: "Liverpool FC",
      shortName: "LIV",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Liverpool-Logo.png",
    },
    date: "07.04.2025",
    time: "17:30",
    stadium: "Old Trafford",
    league: {
      name: "Premier League",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Premier-League-Logo.png",
    },
    status: "live",
    score: {
      home: 0,
      away: 2,
    },
  },
  {
    id: "live-3",
    homeTeam: {
      id: "psg",
      name: "Paris Saint-Germain",
      shortName: "PSG",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Paris-Saint-Germain-Logo.png",
    },
    awayTeam: {
      id: "marseille",
      name: "Olympique Marseille",
      shortName: "OM",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Marseille-Logo.png",
    },
    date: "07.04.2025",
    time: "20:00",
    stadium: "Parc des Princes",
    league: {
      name: "Ligue 1",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Ligue-1-Logo.png",
    },
    status: "live",
    score: {
      home: 1,
      away: 0,
    },
  },
] as const;

export const UPCOMING_MATCHES: Match[] = [
  {
    id: "upcoming-1",
    homeTeam: {
      id: "chelsea",
      name: "Chelsea FC",
      shortName: "CHE",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Chelsea-Logo.png",
    },
    awayTeam: {
      id: "manchester-city",
      name: "Manchester City",
      shortName: "MCI",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Manchester-City-Logo.png",
    },
    date: "08.04.2025",
    time: "16:30",
    stadium: "Stamford Bridge",
    league: {
      name: "Premier League",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Premier-League-Logo.png",
    },
    status: "upcoming",
  },
  {
    id: "upcoming-2",
    homeTeam: {
      id: "bayern-munich",
      name: "Bayern Munich",
      shortName: "BAY",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Bayern-Munich-Logo.png",
    },
    awayTeam: {
      id: "borussia-dortmund",
      name: "Borussia Dortmund",
      shortName: "BVB",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Borussia-Dortmund-Logo.png",
    },
    date: "09.04.2025",
    time: "18:45",
    stadium: "Allianz Arena",
    league: {
      name: "Bundesliga",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Bundesliga-Logo.png",
    },
    status: "upcoming",
  },
  {
    id: "upcoming-3",
    homeTeam: {
      id: "juventus",
      name: "Juventus FC",
      shortName: "JUV",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Juventus-Logo.png",
    },
    awayTeam: {
      id: "ac-milan",
      name: "AC Milan",
      shortName: "MIL",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/AC-Milan-Logo.png",
    },
    date: "10.04.2025",
    time: "21:00",
    stadium: "Allianz Stadium",
    league: {
      name: "Serie A",
      logo: "https://logos-world.net/wp-content/uploads/2020/06/Serie-A-Logo.png",
    },
    status: "upcoming",
  },
] as const;

export const SPORTS_CATEGORIES: CategoryData[] = [
  {
    id: "football",
    name: "Football",
    icon: FootballIcon,
    backgroundColor: "bg-[#2E7D32]",
  },
  {
    id: "padel",
    name: "Padel",
    icon: TennisRacketIcon,
    backgroundColor: "bg-[#0077B6]",
  },
  {
    id: "surf",
    name: "Surf",
    icon: SurfboardIcon,
    backgroundColor: "bg-cyan-600",
  },
  {
    id: "basketball",
    name: "Basketball",
    icon: Basketball01Icon,
    backgroundColor: "bg-orange-600",
  },
  {
    id: "gym",
    name: "Gym",
    icon: Dumbbell03Icon,
    backgroundColor: "bg-red-600",
  },
  {
    id: "tennis",
    name: "Tennis",
    icon: TennisBallIcon,
    backgroundColor: "bg-[#4CAF50]",
  },
] as const;

export const PITCH_STATUS = {
  OPEN: "OPEN NOW",
  CLOSED: "CLOSED",
  CLOSING_SOON: "CLOSING SOON",
  FULLY_BOOKED: "FULLY BOOKED",
} as const;

export const PITCH_TYPES = {
  NATURAL: "Natural",
  ARTIFICIAL: "Artificial",
  HYBRID: "Hybrid",
} as const;

export const PITCH_SIZES = {
  SMALL: "5v5",
  MEDIUM: "7v7",
  LARGE: "11v11",
} as const;

export const DISTRICTS = {
  CENTRE_VILLE: "Centre-Ville",
  MAARIF: "Maarif",
  GAUTHIER: "Gauthier",
  RACINE: "Racine",
  BOURGOGNE: "Bourgogne",
  ANFA: "Anfa",
  AIN_DIAB: "Ain Diab",
  SIDI_BELYOUT: "Sidi Belyout",
  DERB_SULTAN: "Derb Sultan",
  HAY_MOHAMMADI: "Hay Mohammadi",
} as const;

export const BUTTON_VARIANTS = {
  primary: "primary",
  secondary: "secondary",
  outline: "outline",
} as const;

export const BOOKING_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  CANCELLED: "cancelled",
  COMPLETED: "completed",
} as const;

// Sample soccer pitch data for Casablanca
export const SAMPLE_SOCCER_PITCHES: SoccerPitchData[] = [
  {
    id: "1",
    name: "Stade Mohammed V Academy",
    image:
      "https://images.unsplash.com/photo-1517747614396-d21a78b850e8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: { score: 4.8, reviewCount: 234 },
    hours: { open: "06:00", close: "23:00", isOpen: true },
    location: {
      distance: "2.1 KM",
      address: "Avenue des FAR",
      district: DISTRICTS.CENTRE_VILLE,
      coordinates: { lat: 33.5731, lng: -7.5898 },
    },
    pitchType: PITCH_TYPES.HYBRID,
    pitchSize: PITCH_SIZES.LARGE,
    pricing: { hourlyRate: 300, currency: "MAD", peakHourRate: 400 },
    amenities: {
      lighting: true,
      parking: true,
      showers: true,
      lockerRoom: true,
      cafeteria: true,
      equipment: false,
    },
    description:
      "Professional-grade hybrid pitch with excellent drainage and FIFA-approved surface.",
    isAvailable: true,
    nextAvailableSlot: "16:00",
  },
  {
    id: "2",
    name: "Complex Sportif Anfa",
    image:
      "https://images.unsplash.com/photo-1743898736124-83581497dfd3?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: { score: 4.6, reviewCount: 189 },
    hours: { open: "07:00", close: "22:00", isOpen: true },
    location: {
      distance: "3.8 KM",
      address: "Boulevard Anfa",
      district: DISTRICTS.ANFA,
      coordinates: { lat: 33.5892, lng: -7.6306 },
    },
    pitchType: PITCH_TYPES.ARTIFICIAL,
    pitchSize: PITCH_SIZES.MEDIUM,
    pricing: { hourlyRate: 250, currency: "MAD", peakHourRate: 350 },
    amenities: {
      lighting: true,
      parking: true,
      showers: true,
      lockerRoom: true,
      cafeteria: false,
      equipment: true,
    },
    description:
      "Modern artificial turf perfect for 7v7 matches with excellent lighting system.",
    isAvailable: true,
    nextAvailableSlot: "18:00",
  },
  {
    id: "3",
    name: "Terrain Maarif Football",
    image:
      "https://images.unsplash.com/photo-1748112448181-6992aa41a1a3?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: { score: 4.4, reviewCount: 156 },
    hours: { open: "08:00", close: "21:00", isOpen: true },
    location: {
      distance: "1.5 KM",
      address: "Rue Abou Bakr Razi",
      district: DISTRICTS.MAARIF,
      coordinates: { lat: 33.5731, lng: -7.6298 },
    },
    pitchType: PITCH_TYPES.ARTIFICIAL,
    pitchSize: PITCH_SIZES.SMALL,
    pricing: { hourlyRate: 180, currency: "MAD", peakHourRate: 220 },
    amenities: {
      lighting: true,
      parking: false,
      showers: false,
      lockerRoom: false,
      cafeteria: false,
      equipment: true,
    },
    description:
      "Compact 5v5 artificial pitch ideal for quick games and training sessions.",
    isAvailable: true,
    nextAvailableSlot: "20:00",
  },
  // {
  //   id: "4",
  //   name: "Stade Ain Diab Sports",
  //   image:
  //     "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=800&h=600&fit=crop",
  //   rating: { score: 4.7, reviewCount: 278 },
  //   hours: { open: "06:00", close: "23:30", isOpen: true },
  //   location: {
  //     distance: "4.2 KM",
  //     address: "Corniche Ain Diab",
  //     district: DISTRICTS.AIN_DIAB,
  //     coordinates: { lat: 33.6073, lng: -7.6944 },
  //   },
  //   pitchType: PITCH_TYPES.NATURAL,
  //   pitchSize: PITCH_SIZES.LARGE,
  //   pricing: { hourlyRate: 280, currency: "MAD", peakHourRate: 380 },
  //   amenities: {
  //     lighting: true,
  //     parking: true,
  //     showers: true,
  //     lockerRoom: true,
  //     cafeteria: true,
  //     equipment: false,
  //   },
  //   description:
  //     "Beautiful natural grass pitch with ocean views, perfect for tournaments.",
  //   isAvailable: true,
  //   nextAvailableSlot: "14:00",
  // },
  // {
  //   id: "5",
  //   name: "Centre Gauthier Football",
  //   image:
  //     "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&h=600&fit=crop",
  //   rating: { score: 4.3, reviewCount: 142 },
  //   hours: { open: "07:30", close: "22:30", isOpen: true },
  //   location: {
  //     distance: "2.8 KM",
  //     address: "Boulevard Rachidi",
  //     district: DISTRICTS.GAUTHIER,
  //     coordinates: { lat: 33.5673, lng: -7.6019 },
  //   },
  //   pitchType: PITCH_TYPES.ARTIFICIAL,
  //   pitchSize: PITCH_SIZES.MEDIUM,
  //   pricing: { hourlyRate: 220, currency: "MAD", peakHourRate: 280 },
  //   amenities: {
  //     lighting: true,
  //     parking: true,
  //     showers: true,
  //     lockerRoom: false,
  //     cafeteria: false,
  //     equipment: true,
  //   },
  //   description:
  //     "Well-maintained artificial pitch in the heart of Gauthier district.",
  //   isAvailable: true,
  //   nextAvailableSlot: "19:00",
  // },
  // {
  //   id: "6",
  //   name: "Terrain Sidi Belyout",
  //   image:
  //     "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&h=600&fit=crop",
  //   rating: { score: 4.2, reviewCount: 98 },
  //   hours: { open: "08:00", close: "20:00", isOpen: false },
  //   location: {
  //     distance: "3.1 KM",
  //     address: "Avenue Allal Ben Abdellah",
  //     district: DISTRICTS.SIDI_BELYOUT,
  //     coordinates: { lat: 33.5892, lng: -7.6136 },
  //   },
  //   pitchType: PITCH_TYPES.ARTIFICIAL,
  //   pitchSize: PITCH_SIZES.SMALL,
  //   pricing: { hourlyRate: 160, currency: "MAD", peakHourRate: 200 },
  //   amenities: {
  //     lighting: false,
  //     parking: true,
  //     showers: false,
  //     lockerRoom: false,
  //     cafeteria: false,
  //     equipment: false,
  //   },
  //   description:
  //     "Budget-friendly 5v5 pitch, great for casual games and practice.",
  //   isAvailable: false,
  //   nextAvailableSlot: "08:00",
  // },
];

// Time slots for booking
export const AVAILABLE_TIME_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
];

export const PEAK_HOURS = ["17:00", "18:00", "19:00", "20:00", "21:00"];

export const DEFAULT_SUGGESTIONS = [
  {
    id: "nearby",
    label: "Nearby",
    description: "Find what’s around you",
    icons:
      "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-2/original/ea5e5ee3-e9d8-48a1-b7e9-1003bf6fe850.png",
  },
  {
    id: "casablanca",
    label: "Casablanca, Morocco",
    description: "Big City of Morocco",
    icons:
      "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-2/original/5161ff40-7ae2-4798-a9c2-5eea7647e2d8.png",
  },
  {
    id: "marrakesh",
    label: "Marrakesh, Morocco",
    description: "Popular tourist city",
    icons:
      "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-2/original/ae8c52ba-f12d-4be1-981e-f3bebb4091b5.png",
  },
  {
    id: "rabat",
    label: "Rabat, Morocco",
    description: "Capital of Morocco",
    icons:
      "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-1/original/6d1d155d-c7db-49d7-87b2-3864332d1487.png",
  },
  {
    id: "agadir",
    label: "Agadir, Morocco",
    description: "Popular beach destination",
    icons:
      "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-1/original/483cc163-44b4-4d45-a1fb-bd36d8e57cc8.png",
  },

  {
    id: "tangier",
    label: "Tangier, Morocco",
    description: "Get summer getawyas",
    icons:
      "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-1/original/e96cd0bc-cdba-4385-8a9c-1c8d1b6af23d.png",
  },
  {
    id: "essouira",
    label: "Essouira, Morocco",
    description: "For its seaside allure",
    icons:
      "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-1/original/c98f58bf-8512-43e3-af54-6c1f0b2c8a23.png",
  },
  {
    id: "fes",
    label: "Fes, Morocco",
    description: "For its stunning architecture",
    icons:
      "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-1/original/da0c721a-a89d-44ef-870c-bb05def18fe6.png",
  },
  {
    id: "el jadida",
    label: "El Jadida, Morocco",
    description: "Equestrianism city",
    icons:
      "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-hawaii-autosuggest-destination-icons-2/original/0fdfef7b-76ab-4930-b90e-a19a478d6660.png",
  },
];

export const AmenitiesData = [
  {
    id: "lighting",
    label: "Lighting",
    icon: <HugeiconsIcon icon={IdeaIcon} size={21} strokeWidth={1.5} />,
  },
  { id: "showers", label: "Showers", icon: <ShowerHead size={22} /> },
  { id: "parking", label: "Parking", icon: <LuCircleParking size={22} /> },

  {
    id: "locker",
    label: "Locker Room",
    icon: <HugeiconsIcon icon={LockerIcon} size={20} strokeWidth={1.5} />,
  },
  {
    id: "ball",
    label: "Ball",
    icon: <HugeiconsIcon icon={FootballIcon} size={22} strokeWidth={1.5} />,
  },
  { id: "shirts", label: "Shirts", icon: <IoShirtOutline size={22} /> },
];

export const leaderboardData: Leader[] = [
  {
    id: 4,
    name: "Bradley Move",
    image:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    score: 10004,
    rank: 4,
    trend: "up",
    position: "GK",
  },
  {
    id: 5,
    name: "Katy Pers",
    image:
      "https://images.pexels.com/photos/247322/pexels-photo-247322.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    score: 9921,
    rank: 5,
    trend: "down",
    position: "ST",
  },
  {
    id: 6,
    name: "Sam Handsome",
    image:
      "https://images.pexels.com/photos/977796/pexels-photo-977796.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    score: 9817,
    rank: 6,
    trend: "down",
    position: "CB",
  },
  {
    id: 7,
    name: "Alice Claudy",
    image:
      "https://images.pexels.com/photos/413885/pexels-photo-413885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    score: 9754,
    rank: 7,
    trend: "same",
    position: "MID",
  },
  {
    id: 8,
    name: "Joshua Bosh",
    image:
      "https://images.pexels.com/photos/862517/pexels-photo-862517.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    score: 9765,
    rank: 8,
    trend: "up",
    muted: true,
    position: "FWD",
  },
];

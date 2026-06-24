import car1 from "@/assets/car-1.jpg";
import car2 from "@/assets/car-2.jpg";
import car3 from "@/assets/car-3.jpg";
import car4 from "@/assets/car-4.jpg";
import car5 from "@/assets/car-5.jpg";
import car6 from "@/assets/car-6.jpg";

export type Vehicle = {
  id: string;
  make: string;
  model: string;
  trim: string;
  year: number;
  price: number;
  mileage: number;
  transmission: "Automatic" | "Manual";
  fuel: "Gasoline" | "Hybrid" | "Electric" | "Diesel";
  drivetrain: "FWD" | "AWD" | "RWD" | "4WD";
  engine: string;
  exterior: string;
  interior: string;
  vin: string;
  bodyStyle: "SUV" | "Sedan" | "Coupe" | "Truck" | "Crossover";
  image: string;
  certified?: boolean;
  newArrival?: boolean;
  featured?: boolean;
  features: string[];
};

export const VEHICLES: Vehicle[] = [
  {
    id: "v-001",
    make: "Aurelia",
    model: "Apex GT",
    trim: "Platinum",
    year: 2024,
    price: 58900,
    mileage: 4210,
    transmission: "Automatic",
    fuel: "Gasoline",
    drivetrain: "AWD",
    engine: "3.0L Twin-Turbo V6",
    exterior: "Pearl White",
    interior: "Black Leather",
    vin: "AURX1A23K9876541",
    bodyStyle: "SUV",
    image: car1,
    certified: true,
    featured: true,
    features: ["Panoramic Roof", "360° Camera", "Heated Seats", "Adaptive Cruise", "Apple CarPlay"],
  },
  {
    id: "v-002",
    make: "Marquise",
    model: "S500",
    trim: "Executive",
    year: 2023,
    price: 64500,
    mileage: 12800,
    transmission: "Automatic",
    fuel: "Gasoline",
    drivetrain: "RWD",
    engine: "4.0L V8 Biturbo",
    exterior: "Obsidian Black",
    interior: "Cognac Nappa Leather",
    vin: "MRQ2BE45L1234567",
    bodyStyle: "Sedan",
    image: car2,
    certified: true,
    featured: true,
    features: ["Massage Seats", "Burmester Audio", "Night Vision", "HUD", "Wireless Charging"],
  },
  {
    id: "v-003",
    make: "Velocita",
    model: "Strada R",
    trim: "Performance",
    year: 2024,
    price: 89200,
    mileage: 1850,
    transmission: "Automatic",
    fuel: "Gasoline",
    drivetrain: "RWD",
    engine: "3.8L Flat-6 Turbo",
    exterior: "Rosso Corsa",
    interior: "Alcantara Black",
    vin: "VLC3CP67M2345678",
    bodyStyle: "Coupe",
    image: car3,
    newArrival: true,
    featured: true,
    features: ["Carbon Ceramic Brakes", "Sport Exhaust", "Launch Control", "Track Mode"],
  },
  {
    id: "v-004",
    make: "Ironside",
    model: "Ranger 1500",
    trim: "Crew Cab LT",
    year: 2022,
    price: 38400,
    mileage: 28500,
    transmission: "Automatic",
    fuel: "Gasoline",
    drivetrain: "4WD",
    engine: "5.3L V8",
    exterior: "Silver Metallic",
    interior: "Charcoal Cloth",
    vin: "IRN4TR89P3456789",
    bodyStyle: "Truck",
    image: car4,
    features: ["Tow Package", "Bedliner", "Backup Camera", "Bluetooth"],
  },
  {
    id: "v-005",
    make: "Northwind",
    model: "Trail XC",
    trim: "Adventure",
    year: 2023,
    price: 29800,
    mileage: 18200,
    transmission: "Automatic",
    fuel: "Hybrid",
    drivetrain: "AWD",
    engine: "2.5L Hybrid I4",
    exterior: "Cobalt Blue",
    interior: "Stone Gray",
    vin: "NWX5CR01Q4567890",
    bodyStyle: "Crossover",
    image: car5,
    newArrival: true,
    features: ["Roof Rails", "Heated Steering", "Lane Assist", "Wireless CarPlay"],
  },
  {
    id: "v-006",
    make: "Lumen",
    model: "EV Pulse",
    trim: "Long Range",
    year: 2024,
    price: 52600,
    mileage: 3400,
    transmission: "Automatic",
    fuel: "Electric",
    drivetrain: "AWD",
    engine: "Dual Motor Electric",
    exterior: "Graphite Gray",
    interior: "Vegan White",
    vin: "LMN6EV23R5678901",
    bodyStyle: "Sedan",
    image: car6,
    certified: true,
    newArrival: true,
    features: ["350mi Range", "Autopilot", "15\" Touchscreen", "Glass Roof", "Supercharging"],
  },
];

export const getVehicle = (id: string) => VEHICLES.find((v) => v.id === id);
export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
export const formatMiles = (n: number) =>
  new Intl.NumberFormat("en-US").format(n) + " mi";
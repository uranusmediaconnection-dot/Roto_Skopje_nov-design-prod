export interface SkopjeHotspot {
  id: string;
  name: string;
  district: string;
  category: "Shopping Mall" | "City Center" | "Cultural" | "Sports & Event" | "Highway Transit";
  dailyImpressions: number;
  peakHours: string;
  description: string;
  image: string;
  coordinates: { x: number; y: number }; // Percentage for interactive map overlay
  popularEvents: string[];
  recommendedTrucks: string[];
}

export interface FleetTruck {
  id: string;
  name: string;
  model: string;
  screenSpecs: {
    sides: string;
    resolution: string;
    dimensions: string;
    brightness: string;
    elevation: string;
  };
  audioSystem: string;
  idealFor: string[];
  image: string;
  status: "Available" | "On Route" | "Scheduled";
}

export interface CaseStudy {
  id: string;
  client: string;
  campaignTitle: string;
  location: string;
  duration: string;
  impressionsDelivered: string;
  increaseInFootTraffic: string;
  quote: string;
  author: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Technical" | "Pricing" | "Permits & Routes";
}

export type Currency = "MKD" | "EUR";

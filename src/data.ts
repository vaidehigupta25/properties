export interface Unit {
  id: string;
  name: string;
  beds: number;
  baths: number;
  sqft: number;
  available: string;
  price: string;
  floorPlanImage?: string;
}

export interface Property {
  id: string;
  name: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  built: number;
  availability: number;
  image: string;
  type: string;
  status: string;
  description: string;
  amenities: string[];
  lat: number;
  lng: number;
  units?: Unit[];
}

export const properties: Property[] = [
  {
    id: "st-charles",
    name: "The St Charles",
    price: "$1,350",
    address: "1165 N Grant St, Denver, CO 80203",
    beds: 2,
    baths: 1,
    sqft: 700,
    built: 1920,
    availability: 2,
    image: "https://photos.zillowstatic.com/fp/8bb4c9567b31586d014bf2ac7adb6cad-p_d.jpg",
    type: "Apartment",
    status: "For Rent",
    description: "Come see these cute two-bedroom one-bathroom homes in the heart of Capitol Hill. All utilities included (except internet.) Ask about our look and lease special!",
    amenities: ["Gas stove/oven", "Pets negotiable", "Secured entry", "Vintage building", "Street Parking"],
    lat: 39.734824,
    lng: -104.983991,
    units: [
      {
        id: "306",
        name: "Unit 306",
        beds: 2,
        baths: 1,
        sqft: 700,
        available: "Mar 24",
        price: "$1,350",
        floorPlanImage: "https://photos.zillowstatic.com/fp/aa0dca49eaa811b416265902d18c7dd8-f_b.jpg"
      },
      {
        id: "207",
        name: "Unit 207",
        beds: 2,
        baths: 1,
        sqft: 700,
        available: "Mar 27",
        price: "$1,375",
        floorPlanImage: "https://photos.zillowstatic.com/fp/aa0dca49eaa811b416265902d18c7dd8-f_b.jpg"
      }
    ]
  },
  {
    id: "collective-rino",
    name: "The Collective RiNo",
    price: "$1,450",
    address: "3701 N Marion St, Denver, CO 80205",
    beds: 0,
    baths: 1,
    sqft: 498,
    built: 2023,
    availability: 48,
    image: "https://photos.zillowstatic.com/fp/769253dfe764ff12a83e0348a93023b3-p_d.jpg",
    type: "Apartment",
    status: "For Rent",
    description: "A stylish 48-unit art themed apartment community with over a dozen of unique pieces from local artists located in Denver's vibrant River North Art District. Designed for modern city living.",
    amenities: ["Art Installations", "Community Rooftop Grills & Firepit", "EV Charging Stations", "Mail Room", "Secured Building", "Garage"],
    lat: 39.768533,
    lng: -104.972685,
    units: [
      {
        id: "502",
        name: "Unit 502",
        beds: 0,
        baths: 1,
        sqft: 498,
        available: "Mar 24",
        price: "$1,450",
        floorPlanImage: "https://photos.zillowstatic.com/fp/a86eac1a610fe858643c50d14dc362e7-f_b.jpg"
      },
      {
        id: "510",
        name: "Unit 510",
        beds: 1,
        baths: 1,
        sqft: 676,
        available: "Apr 15",
        price: "$1,595",
        floorPlanImage: "https://photos.zillowstatic.com/fp/a86eac1a610fe858643c50d14dc362e7-f_b.jpg"
      }
    ]
  },
  {
    id: "1651-washington",
    name: "1651 Washington",
    price: "$775",
    address: "1651 N Washington St, Denver, CO 80203",
    beds: 0,
    baths: 1,
    sqft: 305,
    built: 2020,
    availability: 5,
    image: "https://photos.zillowstatic.com/fp/0c986dfb9a63e0f72f4096ddd6b7c1a2-p_d.jpg",
    type: "Apartment",
    status: "For Rent",
    description: "Modern studio living in North Capitol Hill. Featuring building-wide wireless, pet-friendly policies, and stainless steel appliances.",
    amenities: ["BuildingWideWireless", "Pet-Friendly", "Shared Community WiFi", "Stainless-Steel Appliances", "Wood-Style Flooring"],
    lat: 39.742615,
    lng: -104.979007,
    units: [
      { id: "3", name: "Unit 3", beds: 0, baths: 1, sqft: 305, available: "Now", price: "$775", floorPlanImage: "https://photos.zillowstatic.com/fp/0c986dfb9a63e0f72f4096ddd6b7c1a2-f_b.jpg" },
      { id: "15", name: "Unit 15", beds: 0, baths: 1, sqft: 305, available: "Mar 24", price: "$790", floorPlanImage: "https://photos.zillowstatic.com/fp/0c986dfb9a63e0f72f4096ddd6b7c1a2-f_b.jpg" },
      { id: "42", name: "Unit 42", beds: 0, baths: 1, sqft: 305, available: "Mar 27", price: "$800", floorPlanImage: "https://photos.zillowstatic.com/fp/0c986dfb9a63e0f72f4096ddd6b7c1a2-f_b.jpg" },
      { id: "10", name: "Unit 10", beds: 0, baths: 1, sqft: 305, available: "Apr 10", price: "$840", floorPlanImage: "https://photos.zillowstatic.com/fp/0c986dfb9a63e0f72f4096ddd6b7c1a2-f_b.jpg" },
      { id: "32", name: "Unit 32", beds: 0, baths: 1, sqft: 305, available: "Apr 20", price: "$870", floorPlanImage: "https://photos.zillowstatic.com/fp/0c986dfb9a63e0f72f4096ddd6b7c1a2-f_b.jpg" }
    ]
  }
];

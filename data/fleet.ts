export type Vehicle = {
  name: string;
  image?: string;
  seating: string;
  bestFor: string;
  luggage: string;
  ac: string;
  familyGroup: string;
};

export const fleet: Vehicle[] = [
  {
    name: "Toyota Innova Crysta",
    image: "/images/fleet/fleet-innova.jpeg",
    seating: "6-7 passengers",
    bestFor: "Airport transfers, premium family trips and longer routes",
    luggage: "Good luggage space for families with medium bags",
    ac: "Full AC comfort",
    familyGroup: "Comfortable choice for families, senior travelers and small groups"
  },
  {
    name: "Suzuki Ertiga",
    image: "/images/fleet/fleet-ertiga.jpeg",
    seating: "6-7 passengers",
    bestFor: "Budget-friendly airport taxi and local transfers",
    luggage: "Best for light to medium luggage",
    ac: "Full AC comfort",
    familyGroup: "Practical option for couples, small families and hotel guests"
  },
  {
    name: "Tempo Traveller",
    image: "/images/fleet/fleet-tempo-traveller.jpeg",
    seating: "Up to 24 passengers",
    bestFor: "Large groups, weddings, events and group sightseeing",
    luggage: "Confirm luggage needs before booking for large groups",
    ac: "AC group cabin",
    familyGroup: "Best for big groups travelling together"
  },
  {
    name: "Hyundai Venue",
    image: "/images/fleet/fleet-venue.jpeg",
    seating: "4 passengers",
    bestFor: "Couples, small families, city transfers and light luggage trips",
    luggage: "Best for light luggage",
    ac: "Full AC comfort",
    familyGroup: "Comfortable compact SUV option for short and medium trips"
  },
  {
    name: "Kia Carens",
    seating: "6-7 passengers",
    bestFor: "Family airport pickup, hotel transfers and local travel",
    luggage: "Suitable for medium luggage with sensible packing",
    ac: "Full AC comfort",
    familyGroup: "Good for families who want a clean, modern MPV"
  },
  {
    name: "Tata Winger",
    seating: "Up to 16 passengers",
    bestFor: "Medium groups, office trips, family groups and sightseeing",
    luggage: "Good for group luggage when planned in advance",
    ac: "AC group cabin",
    familyGroup: "Comfortable option for mid-size groups"
  }
];

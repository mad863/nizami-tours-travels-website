export type Vehicle = {
  name: string;
  seating: string;
  bestFor: string;
  luggage: string;
  familyGroup: string;
};

export const fleet: Vehicle[] = [
  {
    name: "Toyota Innova Crysta",
    seating: "6-7 passengers",
    bestFor: "Airport transfers, premium family trips and longer routes",
    luggage: "Good luggage space for families with medium bags",
    familyGroup: "Comfortable choice for families, senior travelers and small groups"
  },
  {
    name: "Kia Carens",
    seating: "6-7 passengers",
    bestFor: "Family airport pickup, hotel transfers and local travel",
    luggage: "Suitable for medium luggage with sensible packing",
    familyGroup: "Good for families who want a clean, modern MPV"
  },
  {
    name: "Suzuki Ertiga",
    seating: "6-7 passengers",
    bestFor: "Budget-friendly airport taxi and local transfers",
    luggage: "Best for light to medium luggage",
    familyGroup: "Practical option for couples, small families and hotel guests"
  },
  {
    name: "Tempo Traveller 24 seater",
    seating: "Up to 24 passengers",
    bestFor: "Large groups, weddings, events and group sightseeing",
    luggage: "Confirm luggage needs before booking for large groups",
    familyGroup: "Best for big groups travelling together"
  },
  {
    name: "Tata Winger 16 seater",
    seating: "Up to 16 passengers",
    bestFor: "Medium groups, office trips, family groups and sightseeing",
    luggage: "Good for group luggage when planned in advance",
    familyGroup: "Comfortable option for mid-size groups"
  }
];

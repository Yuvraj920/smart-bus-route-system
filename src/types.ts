export interface LatLng {
  lat: number;
  lng: number;
}

export interface BusStop {
  id: string;
  name: string;
  location: LatLng;
}

export interface TransitRoute {
  id: string;
  name: string;
  stops: BusStop[];
  color: string;
}

export const ROUTES: TransitRoute[] = [
  {
    id: "route-101",
    name: "101 | Delhi Express",
    color: "#10b981", // Emerald
    stops: [
      { id: "s1", name: "Rajiv Chowk", location: { lat: 28.6328, lng: 77.2197 } },
      { id: "s2", name: "Dhaula Kuan", location: { lat: 28.5919, lng: 77.1615 } },
      { id: "s3", name: "Ambience Mall", location: { lat: 28.5039, lng: 77.0973 } },
      { id: "s4", name: "Cyber Hub", location: { lat: 28.4950, lng: 77.0878 } },
      { id: "s5", name: "IFFCO Chowk", location: { lat: 28.4719, lng: 77.0722 } },
    ]
  },
  {
    id: "route-202",
    name: "202 | Airport Shuttle",
    color: "#f59e0b", // Amber
    stops: [
      { id: "s6", name: "IGI Terminal 3", location: { lat: 28.5562, lng: 77.0862 } },
      { id: "s7", name: "Aero City", location: { lat: 28.5492, lng: 77.1211 } },
      { id: "s8", name: "Mahipalpur", location: { lat: 28.5398, lng: 77.1326 } },
      { id: "s9", name: "DLF Phase 3", location: { lat: 28.4930, lng: 77.1000 } },
      { id: "s10", name: "Huda City Centre", location: { lat: 28.4593, lng: 77.0726 } },
    ]
  },
  {
    id: "route-404",
    name: "404 | Gurgaon Metro Connect",
    color: "#3b82f6", // Blue
    stops: [
      { id: "s11", name: "Sikanderpur", location: { lat: 28.4816, lng: 77.0931 } },
      { id: "s12", name: "MG Road", location: { lat: 28.4800, lng: 77.0800 } },
      { id: "s13", name: "Sector 44", location: { lat: 28.4591, lng: 77.0620 } },
      { id: "s14", name: "Golf Course Rd", location: { lat: 28.4412, lng: 77.0920 } },
      { id: "s15", name: "Sector 56", location: { lat: 28.4215, lng: 77.1050 } },
    ]
  },
  {
    id: "route-707",
    name: "707 | Old Delhi Heritage",
    color: "#ec4899", // Pink
    stops: [
      { id: "s16", name: "Red Fort", location: { lat: 28.6562, lng: 77.2410 } },
      { id: "s17", name: "Jama Masjid", location: { lat: 28.6507, lng: 77.2334 } },
      { id: "s18", name: "Chandni Chowk", location: { lat: 28.6506, lng: 77.2300 } },
      { id: "s19", name: "Kashmere Gate", location: { lat: 28.6675, lng: 77.2282 } },
      { id: "s20", name: "Civil Lines", location: { lat: 28.6766, lng: 77.2222 } },
    ]
  }
];

export interface BusInstance {
  id: string;
  routeId: string;
  position: LatLng;
  progress: number; // 0 to 1
  speed: number;
  direction: 'forward' | 'backward';
}

export interface City {
  id: number;
  name: string;
  slug?: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export const cities: City[] = [
  // Africa
  { id: 360630, name: "Cairo", slug: "cairo", country: "Egypt", admin1: "Cairo Governorate", latitude: 30.06263, longitude: 31.24967 },
  { id: 2332459, name: "Lagos", slug: "lagos", country: "Nigeria", admin1: "Lagos", latitude: 6.45407, longitude: 3.39467 },
  { id: 184745, name: "Nairobi", slug: "nairobi", country: "Kenya", admin1: "Nairobi County", latitude: -1.28333, longitude: 36.81667 },
  { id: 3369157, name: "Cape Town", slug: "cape-town", country: "South Africa", admin1: "Western Cape", latitude: -33.92584, longitude: 18.42322 },
  { id: 2553604, name: "Casablanca", slug: "casablanca", country: "Morocco", admin1: "Casablanca-Settat", latitude: 33.58831, longitude: -7.61138 },

  // Asia
  { id: 1850147, name: "Tokyo", slug: "tokyo", country: "Japan", admin1: "Tokyo", latitude: 35.6895, longitude: 139.69171 },
  { id: 1816670, name: "Beijing", slug: "beijing", country: "China", admin1: "Beijing Municipality", latitude: 39.9075, longitude: 116.39723 },
  { id: 1261481, name: "New Delhi", slug: "new-delhi", country: "India", admin1: "National Capital Territory of Delhi", latitude: 28.62137, longitude: 77.2148 },
  { id: 1880252, name: "Singapore", slug: "singapore", country: "Singapore", latitude: 1.28967, longitude: 103.85007 },
  { id: 1609350, name: "Bangkok", slug: "bangkok", country: "Thailand", admin1: "Bangkok", latitude: 13.75398, longitude: 100.50144 },
  { id: 292223, name: "Dubai", slug: "dubai", country: "United Arab Emirates", admin1: "Dubai", latitude: 25.07725, longitude: 55.30927 },
  { id: 1835848, name: "Seoul", slug: "seoul", country: "South Korea", admin1: "Seoul", latitude: 37.566, longitude: 126.9784 },
  { id: 1642911, name: "Jakarta", slug: "jakarta", country: "Indonesia", admin1: "Jakarta Special Capital Region", latitude: -6.21462, longitude: 106.84513 },

  // Europe
  { id: 2643743, name: "London", slug: "london", country: "United Kingdom", admin1: "England", latitude: 51.50853, longitude: -0.12574 },
  { id: 2988507, name: "Paris", slug: "paris", country: "France", admin1: "Île-de-France Region", latitude: 48.85341, longitude: 2.3488 },
  { id: 2950159, name: "Berlin", slug: "berlin", country: "Germany", admin1: "State of Berlin", latitude: 52.52437, longitude: 13.41053 },
  { id: 3117735, name: "Madrid", slug: "madrid", country: "Spain", admin1: "Madrid", latitude: 40.4165, longitude: -3.70256 },
  { id: 3169070, name: "Rome", slug: "rome", country: "Italy", admin1: "Lazio", latitude: 41.89193, longitude: 12.51133 },
  { id: 524901, name: "Moscow", slug: "moscow", country: "Russia", admin1: "Moscow", latitude: 55.75204, longitude: 37.61781 },

  // North America
  { id: 5128581, name: "New York", slug: "new-york", country: "United States", admin1: "New York", latitude: 40.71427, longitude: -74.00597 },
  { id: 5368361, name: "Los Angeles", slug: "los-angeles", country: "United States", admin1: "California", latitude: 34.05223, longitude: -118.24368 },
  { id: 6167865, name: "Toronto", slug: "toronto", country: "Canada", admin1: "Ontario", latitude: 43.65333, longitude: -79.38389 },
  { id: 3530597, name: "Mexico City", slug: "mexico-city", country: "Mexico", admin1: "Mexico City", latitude: 19.42847, longitude: -99.12766 },
  { id: 6173331, name: "Vancouver", slug: "vancouver", country: "Canada", admin1: "British Columbia", latitude: 49.24966, longitude: -123.11934 },

  // South America
  { id: 3448439, name: "São Paulo", slug: "sao-paulo", country: "Brazil", admin1: "São Paulo", latitude: -23.5475, longitude: -46.63611 },
  { id: 3435910, name: "Buenos Aires", slug: "buenos-aires", country: "Argentina", admin1: "Buenos Aires F.D.", latitude: -34.61315, longitude: -58.37723 },
  { id: 3936456, name: "Lima", slug: "lima", country: "Peru", admin1: "Lima Province", latitude: -12.04318, longitude: -77.02824 },
  { id: 3688689, name: "Bogotá", slug: "bogota", country: "Colombia", admin1: "Bogota D.C.", latitude: 4.60971, longitude: -74.08175 },

  // Oceania
  { id: 2147714, name: "Sydney", slug: "sydney", country: "Australia", admin1: "New South Wales", latitude: -33.86785, longitude: 151.20732 },
  { id: 2158177, name: "Melbourne", slug: "melbourne", country: "Australia", admin1: "Victoria", latitude: -37.814, longitude: 144.96332 },
  { id: 2193733, name: "Auckland", slug: "auckland", country: "New Zealand", admin1: "Auckland", latitude: -36.84853, longitude: 174.76349 },
];

export function formatCityLabel(city: Pick<City, "name" | "country" | "admin1">): string {
  const parts = [city.name];

  if (city.admin1 && city.admin1 !== city.name) {
    parts.push(city.admin1);
  }

  if (city.country) {
    parts.push(city.country);
  }

  return parts.join(", ");
}

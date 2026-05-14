export interface PortCity {
  name: string;
  country: string;
  lng: number;
  lat: number;
  region: string;
}

export const portCities: Record<string, PortCity> = {
  // Asia Pacific
  shanghai: { name: "Shanghai", country: "China", lng: 121.4737, lat: 31.2304, region: "Asia Pacific" },
  singapore: { name: "Singapore", country: "Singapore", lng: 103.8198, lat: 1.3521, region: "Asia Pacific" },
  shenzhen: { name: "Shenzhen", country: "China", lng: 114.0579, lat: 22.5431, region: "Asia Pacific" },
  ningbo: { name: "Ningbo-Zhoushan", country: "China", lng: 121.5440, lat: 29.8683, region: "Asia Pacific" },
  guangzhou: { name: "Guangzhou", country: "China", lng: 113.2644, lat: 23.1291, region: "Asia Pacific" },
  qingdao: { name: "Qingdao", country: "China", lng: 120.3826, lat: 36.0671, region: "Asia Pacific" },
  busan: { name: "Busan", country: "South Korea", lng: 129.0756, lat: 35.1796, region: "Asia Pacific" },
  "hong kong": { name: "Hong Kong", country: "China", lng: 114.1694, lat: 22.3193, region: "Asia Pacific" },
  tokyo: { name: "Tokyo", country: "Japan", lng: 139.6917, lat: 35.6895, region: "Asia Pacific" },
  yokohama: { name: "Yokohama", country: "Japan", lng: 139.6380, lat: 35.4437, region: "Asia Pacific" },
  kobe: { name: "Kobe", country: "Japan", lng: 135.1955, lat: 34.6901, region: "Asia Pacific" },
  kaohsiung: { name: "Kaohsiung", country: "Taiwan", lng: 120.3014, lat: 22.6273, region: "Asia Pacific" },
  "ho chi minh": { name: "Ho Chi Minh City", country: "Vietnam", lng: 106.6297, lat: 10.8231, region: "Asia Pacific" },
  jakarta: { name: "Tanjung Priok", country: "Indonesia", lng: 106.8880, lat: -6.0969, region: "Asia Pacific" },
  "port klang": { name: "Port Klang", country: "Malaysia", lng: 101.3904, lat: 2.9984, region: "Asia Pacific" },
  laem_chabang: { name: "Laem Chabang", country: "Thailand", lng: 100.8836, lat: 13.0831, region: "Asia Pacific" },
  manila: { name: "Manila", country: "Philippines", lng: 120.9842, lat: 14.5995, region: "Asia Pacific" },
  colombo: { name: "Colombo", country: "Sri Lanka", lng: 79.8612, lat: 6.9271, region: "Asia Pacific" },
  sydney: { name: "Sydney", country: "Australia", lng: 151.2093, lat: -33.8688, region: "Asia Pacific" },
  melbourne: { name: "Melbourne", country: "Australia", lng: 144.9631, lat: -37.8136, region: "Asia Pacific" },

  // South Asia & Middle East
  mumbai: { name: "Mumbai (JNPT)", country: "India", lng: 72.8777, lat: 19.0760, region: "South Asia" },
  chennai: { name: "Chennai", country: "India", lng: 80.2707, lat: 13.0827, region: "South Asia" },
  mundra: { name: "Mundra", country: "India", lng: 69.7196, lat: 22.8396, region: "South Asia" },
  dubai: { name: "Jebel Ali", country: "UAE", lng: 55.0272, lat: 25.0104, region: "Middle East" },
  "abu dhabi": { name: "Khalifa Port", country: "UAE", lng: 54.6469, lat: 24.8131, region: "Middle East" },
  jeddah: { name: "Jeddah", country: "Saudi Arabia", lng: 39.1885, lat: 21.4858, region: "Middle East" },
  salalah: { name: "Salalah", country: "Oman", lng: 54.0924, lat: 16.9396, region: "Middle East" },
  karachi: { name: "Karachi", country: "Pakistan", lng: 67.0011, lat: 24.8607, region: "South Asia" },

  // Europe
  rotterdam: { name: "Rotterdam", country: "Netherlands", lng: 4.4777, lat: 51.9244, region: "Europe" },
  antwerp: { name: "Antwerp", country: "Belgium", lng: 4.4025, lat: 51.2194, region: "Europe" },
  hamburg: { name: "Hamburg", country: "Germany", lng: 9.9937, lat: 53.5511, region: "Europe" },
  bremerhaven: { name: "Bremerhaven", country: "Germany", lng: 8.5809, lat: 53.5396, region: "Europe" },
  felixstowe: { name: "Felixstowe", country: "UK", lng: 1.3509, lat: 51.9536, region: "Europe" },
  london: { name: "London Gateway", country: "UK", lng: 0.4784, lat: 51.4858, region: "Europe" },
  piraeus: { name: "Piraeus", country: "Greece", lng: 23.6353, lat: 37.9475, region: "Europe" },
  valencia: { name: "Valencia", country: "Spain", lng: -0.3240, lat: 39.4490, region: "Europe" },
  barcelona: { name: "Barcelona", country: "Spain", lng: 2.1734, lat: 41.3851, region: "Europe" },
  algeciras: { name: "Algeciras", country: "Spain", lng: -5.4536, lat: 36.1408, region: "Europe" },
  "le havre": { name: "Le Havre", country: "France", lng: 0.1079, lat: 49.4944, region: "Europe" },
  marseille: { name: "Marseille", country: "France", lng: 5.3698, lat: 43.2965, region: "Europe" },
  genoa: { name: "Genoa", country: "Italy", lng: 8.9463, lat: 44.4056, region: "Europe" },
  gioia_tauro: { name: "Gioia Tauro", country: "Italy", lng: 15.8957, lat: 38.4318, region: "Europe" },
  gdansk: { name: "Gdańsk", country: "Poland", lng: 18.6466, lat: 54.3520, region: "Europe" },
  gothenburg: { name: "Gothenburg", country: "Sweden", lng: 11.9746, lat: 57.7089, region: "Europe" },

  // Africa
  "tanger med": { name: "Tanger Med", country: "Morocco", lng: -5.7973, lat: 35.8854, region: "Africa" },
  "port said": { name: "Port Said", country: "Egypt", lng: 32.3019, lat: 31.2565, region: "Africa" },
  durban: { name: "Durban", country: "South Africa", lng: 31.0218, lat: -29.8587, region: "Africa" },
  "cape town": { name: "Cape Town", country: "South Africa", lng: 18.4241, lat: -33.9249, region: "Africa" },
  lagos: { name: "Lagos (Apapa)", country: "Nigeria", lng: 3.3792, lat: 6.5244, region: "Africa" },
  mombasa: { name: "Mombasa", country: "Kenya", lng: 39.6682, lat: -4.0435, region: "Africa" },
  djibouti: { name: "Djibouti", country: "Djibouti", lng: 43.1456, lat: 11.5721, region: "Africa" },

  // Americas
  "los angeles": { name: "Los Angeles/Long Beach", country: "USA", lng: -118.2437, lat: 33.7397, region: "North America" },
  "new york": { name: "New York/New Jersey", country: "USA", lng: -74.0060, lat: 40.7128, region: "North America" },
  savannah: { name: "Savannah", country: "USA", lng: -81.0998, lat: 32.0809, region: "North America" },
  houston: { name: "Houston", country: "USA", lng: -95.2699, lat: 29.7452, region: "North America" },
  seattle: { name: "Seattle/Tacoma", country: "USA", lng: -122.3321, lat: 47.6062, region: "North America" },
  vancouver: { name: "Vancouver", country: "Canada", lng: -123.1216, lat: 49.2827, region: "North America" },
  montreal: { name: "Montreal", country: "Canada", lng: -73.5673, lat: 45.5017, region: "North America" },
  colon: { name: "Colón", country: "Panama", lng: -79.9046, lat: 9.3547, region: "Central America" },
  balboa: { name: "Balboa", country: "Panama", lng: -79.5629, lat: 8.9574, region: "Central America" },
  manzanillo: { name: "Manzanillo", country: "Mexico", lng: -104.3188, lat: 19.1138, region: "Central America" },
  santos: { name: "Santos", country: "Brazil", lng: -46.3289, lat: -23.9608, region: "South America" },
  "buenos aires": { name: "Buenos Aires", country: "Argentina", lng: -58.3816, lat: -34.6037, region: "South America" },
  callao: { name: "Callao", country: "Peru", lng: -77.1456, lat: -12.0565, region: "South America" },
  cartagena: { name: "Cartagena", country: "Colombia", lng: -75.5144, lat: 10.3910, region: "South America" },
};

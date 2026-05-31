// Mock data for sea routes, shipments, agents etc.

export interface Port {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
}

export interface SeaRoute {
  id: string;
  name: string;
  origin: Port;
  destination: Port;
  waypoints: [number, number][];
  riskLevel: "low" | "medium" | "high";
  distance: number; // nautical miles
  estimatedDays: number;
  costEstimate: number;
  safetyScore: number; // 0-100
}

export interface Shipment {
  id: string;
  trackingId: string;
  cargo: string;
  weight: string;
  origin: Port;
  destination: Port;
  route: SeaRoute;
  status: "in-transit" | "delivered" | "delayed" | "cancelled" | "scheduled";
  departureDate: string;
  estimatedArrival: string;
  actualArrival?: string;
  carrier: string;
  vessel: string;
  progress: number; // 0-100
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  status: "active" | "processing" | "idle" | "error";
  icon: string;
  color: string;
  lastUpdate: string;
  accuracy: number;
}

// Ports
export const ports: Port[] = [
  { id: "p1", name: "Shanghai", country: "China", lat: 31.2304, lng: 121.4737 },
  { id: "p2", name: "Singapore", country: "Singapore", lat: 1.2644, lng: 103.8222 },
  { id: "p3", name: "Rotterdam", country: "Netherlands", lat: 51.9244, lng: 4.4777 },
  { id: "p4", name: "Los Angeles", country: "USA", lat: 33.7361, lng: -118.2619 },
  { id: "p5", name: "Dubai (Jebel Ali)", country: "UAE", lat: 25.0143, lng: 55.0802 },
  { id: "p6", name: "Hamburg", country: "Germany", lat: 53.5511, lng: 9.9937 },
  { id: "p7", name: "Mumbai (JNPT)", country: "India", lat: 18.9489, lng: 72.9518 },
  { id: "p8", name: "Busan", country: "South Korea", lat: 35.1028, lng: 129.0403 },
  { id: "p9", name: "Antwerp", country: "Belgium", lat: 51.2194, lng: 4.4025 },
  { id: "p10", name: "Colombo", country: "Sri Lanka", lat: 6.9271, lng: 79.8612 },
];

// Sea Routes
export const seaRoutes: SeaRoute[] = [
  {
    id: "r1",
    name: "Shanghai → Rotterdam (Suez Canal)",
    origin: ports[0]!,
    destination: ports[2]!,
    waypoints: [
      [121.47, 31.23],  // Shanghai
      [117.0, 23.0],    // South China Sea
      [104.0, 1.3],     // Singapore Strait
      [80.0, 6.9],      // Sri Lanka
      [55.0, 12.0],     // Gulf of Aden
      [43.0, 12.5],     // Bab el-Mandeb
      [33.0, 28.0],     // Suez Canal
      [33.0, 31.3],     // Port Said
      [10.0, 36.0],     // Mediterranean
      [-5.0, 36.0],     // Strait of Gibraltar
      [-9.0, 43.0],     // Bay of Biscay
      [4.48, 51.92],    // Rotterdam
    ],
    riskLevel: "medium",
    distance: 10500,
    estimatedDays: 28,
    costEstimate: 245000,
    safetyScore: 76,
  },
  {
    id: "r2",
    name: "Singapore → Los Angeles (Trans-Pacific)",
    origin: ports[1]!,
    destination: ports[3]!,
    waypoints: [
      [103.82, 1.26],   // Singapore
      [114.0, 8.0],     // South China Sea
      [125.0, 18.0],    // Philippines
      [140.0, 25.0],    // Pacific
      [160.0, 30.0],    // Mid-Pacific
      [180.0, 32.0],    // Date Line
      [-160.0, 33.0],   // East Pacific
      [-140.0, 33.5],   // Central Pacific
      [-118.26, 33.74], // Los Angeles
    ],
    riskLevel: "low",
    distance: 8700,
    estimatedDays: 18,
    costEstimate: 189000,
    safetyScore: 92,
  },
  {
    id: "r3",
    name: "Dubai → Hamburg (Suez Canal)",
    origin: ports[4]!,
    destination: ports[5]!,
    waypoints: [
      [55.08, 25.01],   // Dubai
      [56.0, 24.5],     // Persian Gulf
      [52.0, 23.0],     // Strait of Hormuz
      [48.0, 14.0],     // Arabian Sea
      [43.0, 12.5],     // Bab el-Mandeb
      [33.0, 28.0],     // Suez Canal
      [33.0, 31.3],     // Port Said
      [10.0, 36.0],     // Mediterranean
      [-5.0, 36.0],     // Gibraltar
      [-9.0, 48.0],     // English Channel
      [3.0, 51.5],      // North Sea
      [9.99, 53.55],    // Hamburg
    ],
    riskLevel: "medium",
    distance: 7200,
    estimatedDays: 20,
    costEstimate: 167000,
    safetyScore: 72,
  },
  {
    id: "r4",
    name: "Mumbai → Rotterdam (Suez Canal)",
    origin: ports[6]!,
    destination: ports[2]!,
    waypoints: [
      [72.95, 18.95],   // Mumbai
      [65.0, 15.0],     // Arabian Sea
      [48.0, 12.0],     // Gulf of Aden
      [43.0, 12.5],     // Bab el-Mandeb
      [38.0, 18.0],     // Red Sea
      [33.0, 28.0],     // Suez Canal
      [33.0, 31.3],     // Port Said
      [15.0, 37.0],     // Mediterranean
      [-5.0, 36.0],     // Gibraltar
      [-9.0, 43.0],     // Bay of Biscay
      [4.48, 51.92],    // Rotterdam
    ],
    riskLevel: "low",
    distance: 6500,
    estimatedDays: 18,
    costEstimate: 142000,
    safetyScore: 85,
  },
  {
    id: "r5",
    name: "Busan → Los Angeles (Trans-Pacific)",
    origin: ports[7]!,
    destination: ports[3]!,
    waypoints: [
      [129.04, 35.10],  // Busan
      [140.0, 35.0],    // Japan
      [155.0, 35.0],    // North Pacific
      [175.0, 37.0],    // Mid-Pacific
      [-165.0, 38.0],   // Pacific
      [-145.0, 37.0],   // East Pacific
      [-125.0, 35.0],   // Near LA
      [-118.26, 33.74], // Los Angeles
    ],
    riskLevel: "low",
    distance: 5900,
    estimatedDays: 14,
    costEstimate: 128000,
    safetyScore: 94,
  },
  {
    id: "r6",
    name: "Shanghai → Singapore (South China Sea)",
    origin: ports[0]!,
    destination: ports[1]!,
    waypoints: [
      [121.47, 31.23],  // Shanghai
      [118.0, 25.0],    // Taiwan Strait
      [115.0, 18.0],    // South China Sea
      [110.0, 10.0],    // Vietnam coast
      [106.0, 5.0],     // Approach
      [103.82, 1.26],   // Singapore
    ],
    riskLevel: "high",
    distance: 2500,
    estimatedDays: 5,
    costEstimate: 58000,
    safetyScore: 61,
  },
];

// Shipments
export const shipments: Shipment[] = [
  {
    id: "s1",
    trackingId: "LAMDA-2024-001",
    cargo: "Electronics & Semiconductors",
    weight: "24,500 TEU",
    origin: ports[0]!,
    destination: ports[2]!,
    route: seaRoutes[0]!,
    status: "in-transit",
    departureDate: "2024-12-01",
    estimatedArrival: "2024-12-29",
    carrier: "Maersk Line",
    vessel: "MV Northern Courage",
    progress: 65,
  },
  {
    id: "s2",
    trackingId: "LAMDA-2024-002",
    cargo: "Automotive Parts",
    weight: "18,200 TEU",
    origin: ports[1]!,
    destination: ports[3]!,
    route: seaRoutes[1]!,
    status: "in-transit",
    departureDate: "2024-12-05",
    estimatedArrival: "2024-12-23",
    carrier: "CMA CGM",
    vessel: "MV Pacific Voyager",
    progress: 42,
  },
  {
    id: "s3",
    trackingId: "LAMDA-2024-003",
    cargo: "Crude Oil",
    weight: "310,000 DWT",
    origin: ports[4]!,
    destination: ports[5]!,
    route: seaRoutes[2]!,
    status: "delayed",
    departureDate: "2024-11-28",
    estimatedArrival: "2024-12-18",
    carrier: "Hapag-Lloyd",
    vessel: "MV Arabian Spirit",
    progress: 78,
  },
  {
    id: "s4",
    trackingId: "LAMDA-2024-004",
    cargo: "Textiles & Garments",
    weight: "12,800 TEU",
    origin: ports[6]!,
    destination: ports[2]!,
    route: seaRoutes[3]!,
    status: "delivered",
    departureDate: "2024-11-15",
    estimatedArrival: "2024-12-03",
    actualArrival: "2024-12-02",
    carrier: "MSC",
    vessel: "MV Mumbai Express",
    progress: 100,
  },
  {
    id: "s5",
    trackingId: "LAMDA-2024-005",
    cargo: "Consumer Electronics",
    weight: "21,000 TEU",
    origin: ports[7]!,
    destination: ports[3]!,
    route: seaRoutes[4]!,
    status: "in-transit",
    departureDate: "2024-12-08",
    estimatedArrival: "2024-12-22",
    carrier: "Evergreen",
    vessel: "MV Ocean Bridge",
    progress: 28,
  },
  {
    id: "s6",
    trackingId: "LAMDA-2024-006",
    cargo: "Pharmaceutical Supplies",
    weight: "8,400 TEU",
    origin: ports[0]!,
    destination: ports[1]!,
    route: seaRoutes[5]!,
    status: "scheduled",
    departureDate: "2024-12-15",
    estimatedArrival: "2024-12-20",
    carrier: "COSCO",
    vessel: "MV Dragon Star",
    progress: 0,
  },
  {
    id: "s7",
    trackingId: "LAMDA-2024-007",
    cargo: "Heavy Machinery",
    weight: "15,600 TEU",
    origin: ports[2]!,
    destination: ports[6]!,
    route: seaRoutes[3]!,
    status: "cancelled",
    departureDate: "2024-12-10",
    estimatedArrival: "2024-12-28",
    carrier: "Yang Ming",
    vessel: "MV Euro Star",
    progress: 0,
  },
];

// AI Agents
export const agents: Agent[] = [
  {
    id: "a1",
    name: "RouteGuard",
    role: "Risk Assessment",
    description: "Analyzes geopolitical, weather, and maritime risk factors to score route safety",
    status: "active",
    icon: "Shield",
    color: "#3b82f6",
    lastUpdate: "2 min ago",
    accuracy: 94.7,
  },
  {
    id: "a2",
    name: "WeatherSense",
    role: "Weather Analysis",
    description: "Processes satellite data and meteorological models for weather predictions",
    status: "processing",
    icon: "CloudRain",
    color: "#06b6d4",
    lastUpdate: "30 sec ago",
    accuracy: 91.2,
  },
  {
    id: "a3",
    name: "PortPulse",
    role: "Port Intelligence",
    description: "Monitors port congestion, berth availability, and processing delays",
    status: "active",
    icon: "Anchor",
    color: "#10b981",
    lastUpdate: "1 min ago",
    accuracy: 88.9,
  },
  {
    id: "a4",
    name: "CostOptimizer",
    role: "Cost Optimization",
    description: "Calculates fuel costs, port fees, and optimal speed for cost efficiency",
    status: "active",
    icon: "DollarSign",
    color: "#f59e0b",
    lastUpdate: "5 min ago",
    accuracy: 92.3,
  },
  {
    id: "a5",
    name: "PirateWatch",
    role: "Security Monitor",
    description: "Tracks piracy incidents, security corridors, and naval patrol zones",
    status: "active",
    icon: "Eye",
    color: "#f43f5e",
    lastUpdate: "45 sec ago",
    accuracy: 96.1,
  },
  {
    id: "a6",
    name: "ComplianceBot",
    role: "Regulatory Compliance",
    description: "Verifies customs regulations, sanctions, and environmental compliance",
    status: "idle",
    icon: "FileCheck",
    color: "#8b5cf6",
    lastUpdate: "15 min ago",
    accuracy: 99.2,
  },
  {
    id: "a7",
    name: "ETAPredictor",
    role: "ETA Prediction",
    description: "Machine learning model for accurate arrival time predictions",
    status: "processing",
    icon: "Clock",
    color: "#ec4899",
    lastUpdate: "10 sec ago",
    accuracy: 93.8,
  },
];

// Dashboard stats
export const dashboardStats = {
  activeShipments: 47,
  onTimeRate: 94.2,
  riskAlerts: 3,
  costSavings: 1280000,
  totalRoutes: 156,
  avgSafetyScore: 82.4,
};

// Activity feed
export const recentActivity = [
  {
    id: "act1",
    type: "alert" as const,
    message: "RouteGuard detected elevated risk on Gulf of Aden corridor",
    time: "2 min ago",
    severity: "warning" as const,
  },
  {
    id: "act2",
    type: "update" as const,
    message: "MV Northern Courage passed Suez Canal checkpoint",
    time: "15 min ago",
    severity: "info" as const,
  },
  {
    id: "act3",
    type: "success" as const,
    message: "LAMDA-2024-004 delivered to Rotterdam 1 day early",
    time: "1 hour ago",
    severity: "success" as const,
  },
  {
    id: "act4",
    type: "alert" as const,
    message: "WeatherSense: Tropical storm forming in South China Sea",
    time: "2 hours ago",
    severity: "danger" as const,
  },
  {
    id: "act5",
    type: "update" as const,
    message: "CostOptimizer recommended speed reduction for MV Pacific Voyager",
    time: "3 hours ago",
    severity: "info" as const,
  },
  {
    id: "act6",
    type: "success" as const,
    message: "PirateWatch: All clear in Malacca Strait for next 48 hours",
    time: "4 hours ago",
    severity: "success" as const,
  },
];

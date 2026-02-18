export const usuario = {
  nombre: "Mauricio López",
  email: "mauricio.lopez@email.com",
  telefono: "+57 312 456 7890",
  ciudad: "Bogotá",
  
  polizas: [
    {
      tipo: "movilidad",
      numero: "AU-2024-0891234",
      vehiculo: "Volvo XC60 2024",
      placa: "ABC123",
      prima: 3850000,
      vigencia: "2025-03-15"
    },
    {
      tipo: "hogar",
      numero: "HO-2024-0567890",
      inmueble: "Apartment 402 - Bogotá",
      valorAsegurado: 520000000,
      prima: 1280000,
      vigencia: "2025-06-20"
    },
    {
      tipo: "empresarial",
      numero: "EM-2024-0234567",
      empresa: "López Logistics",
      activo: "Warehouse A",
      valorAsegurado: 2800000000,
      prima: 12500000,
      vigencia: "2025-09-10"
    }
  ]
}

export const gemeloMovilidad = {
  puntajeGeneral: 89,
  descuentoGanado: 22,
  ahorroEstimado: 847000,
  fuel: 45,
  location: "Calle 100, Bogotá",
  locationUpdated: "2m ago",
  
  factores: {
    suavidadManejo: { valor: 92, descripcion: "Smooth braking and acceleration" },
    velocidadResponsable: { valor: 85, descripcion: "Speed limit compliance" },
    kilometraje: { valor: 88, descripcion: "14,200 km/year (moderate)" },
    horariosSeguro: { valor: 90, descripcion: "Mostly daytime driving" },
    mantenimiento: { valor: 80, descripcion: "Service up to date" }
  },
  
  ultimosViajes: [
    { fecha: "2025-02-18 07:15", origen: "Suba", destino: "Chico", km: 18, duracion: "48 min", puntaje: 89 },
    { fecha: "2025-02-17 18:30", origen: "Chico", destino: "Suba", km: 18, duracion: "62 min", puntaje: 85 },
    { fecha: "2025-02-17 07:20", origen: "Suba", destino: "Chico", km: 18, duracion: "45 min", puntaje: 91 }
  ],
  
  mantenimiento: {
    proximoCambioAceite: "1,200 km",
    alertas: ["Brake wear detected. Digital Twin simulation detected potential brake wear. Schedule a check-up?"]
  }
}

export const gemeloHogar = {
  estadoGeneral: "secure",
  indiceRiesgo: 22,
  direccion: "Apartment 402, Bogotá",
  area: 110,
  valorAsegurado: 520000000,
  guardianMode: true,
  homeEmpty: true,
  homeEmptyHours: 12,
  discountApplied: 8,
  discountAmount: 42000,
  
  alertasActivas: [
    {
      tipo: "clima",
      prioridad: "alta" as const,
      titulo: "Weather Alert",
      descripcion: "Heavy rain detected in your home area. Digital Twin confirms: windows are closed.",
      timestamp: "2 min ago"
    }
  ],
  
  factoresRiesgo: {
    climatico: { nivel: 35, descripcion: "Rainy season - moderate risk" },
    seguridad: { nivel: 18, descripcion: "Quiet area - low crime index" },
    estructural: { nivel: 10, descripcion: "Building 2020 - good condition" },
    servicios: { nivel: 15, descripcion: "Stable public services" }
  }
}

export const gemeloEmpresarial = {
  empresa: "López Logistics",
  activo: "Warehouse A",
  estadoGeneral: "monitoring",
  indiceRiesgo: 28,
  
  warehouseStatus: {
    temperature: 24,
    humidity: 65,
    sensors: { active: 12, total: 12 }
  },
  
  equiposCriticos: [
    {
      nombre: "Compressor #3",
      estado: "normal" as const,
      temperatura: 68,
      vibracion: 2.1,
      horasOperacion: 8420,
      proximoMantenimiento: "15 days"
    },
    {
      nombre: "Conveyor Belt Main",
      estado: "normal" as const,
      temperatura: 42,
      eficiencia: 94,
      horasOperacion: 12890,
      proximoMantenimiento: "45 days"
    }
  ],
  
  anomalyAlert: {
    titulo: "Anomaly Alert",
    descripcion: "Sudden temperature rise in Warehouse A (24°C). Fire risk increased by +15%.",
    action: "View Details"
  },
  
  simulacionesRiesgo: {
    sinPrevencion: 180000000,
    conPrevencion: 45000000
  }
}

// SaaS / CoE Data
export const saasData = {
  kpis: {
    activeTwins: { value: "7,142", change: "+234 today" },
    dataPointsSec: { value: "1.2M", change: "12%" },
    aiDecisions: { value: "342", detail: "97% automated" },
    claimsSaved: { value: "$2.1M", detail: "This quarter" }
  },
  
  vehicleTelemetry: [
    { time: "04:00", value: 20 },
    { time: "06:00", value: 35 },
    { time: "08:00", value: 65 },
    { time: "10:00", value: 55 },
    { time: "12:00", value: 45 },
    { time: "14:00", value: 50 },
    { time: "16:00", value: 40 },
    { time: "18:00", value: 55 },
    { time: "20:00", value: 30 }
  ],
  
  homeSensors: [
    { time: "00:00", value: 40 },
    { time: "02:00", value: 35 },
    { time: "04:00", value: 55 },
    { time: "06:00", value: 70 },
    { time: "08:00", value: 85 },
    { time: "10:00", value: 45 },
    { time: "12:00", value: 90 },
    { time: "14:00", value: 60 },
    { time: "16:00", value: 75 },
    { time: "18:00", value: 50 },
    { time: "20:00", value: 65 }
  ],
  
  iaDecisions: [
    { action: "Underwriting", agent: "María García", detail: "Auto-approved - Confidence: 97%", time: "2 min ago", model: "Gemini 1.5 Pro" },
    { action: "Claim Assessment", agent: "Carlos Ruiz", detail: "Escalated to human - Confidence: 68%", time: "5 min ago", model: "Gemini 1.5 Pro" },
    { action: "Risk Scoring", agent: "López Logistics", detail: "Risk level: Medium - Confidence: 91%", time: "8 min ago", model: "Gemini 1.5 Pro" },
    { action: "Renewal Pricing", agent: "Mauricio López", detail: "12% discount applied - Confidence: 95%", time: "12 min ago", model: "Gemini 1.5 Pro" }
  ],
  
  simulation: {
    scenario: "Flood Event in Bogotá",
    riskLevel: "Medium Risk",
    severity: 30,
    capitalImpact: "$54M",
    affectedTwins: "2,160",
    estClaims: "1,350"
  },
  
  governance: [
    { action: "Data Access", detail: "Vehicle Telemetry — Mauricio López", status: "Authorized", time: "1 min ago" },
    { action: "Data Export", detail: "Home Sensor Logs — Batch 2K", status: "Authorized", time: "5 min ago" },
    { action: "Data Deletion", detail: "Historical GPS — Carlos R.", status: "Completed", time: "12 min ago" },
    { action: "Data Access", detail: "Warehouse Temp Logs — López Logistics", status: "Authorized", time: "15 min ago" },
    { action: "Consent Update", detail: "Mauricio López — Marketing Opt-out", status: "Updated", time: "22 min ago" }
  ],
  
  churnData: [
    { month: "Jan", before: 12, after: 11 },
    { month: "Feb", before: 14, after: 10 },
    { month: "Mar", before: 13, after: 9 },
    { month: "Apr", before: 15, after: 8 },
    { month: "May", before: 14, after: 7 },
    { month: "Jun", before: 16, after: 8 },
    { month: "Jul", before: 15, after: 7 },
    { month: "Aug", before: 14, after: 6 }
  ]
}

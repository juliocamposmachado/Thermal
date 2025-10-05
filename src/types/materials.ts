// types/materials.ts

// Propriedades físicas dos materiais
export interface PhysicalProperties {
  density: number; // kg/m³
  specificHeat: number; // J/(kg·K)
  thermalConductivity: number; // W/(m·K)
  electricalResistivity: number; // Ω·m
  magneticPermeability: number; // H/m
  curieTempperature?: number; // °C (para materiais ferromagnéticos)
  thermalExpansion: number; // 1/K
}

// Status elétrico do sistema de indução
export interface ElectricalStatus {
  voltage: number; // V
  current: number; // A
  power: number; // W
  frequency: number; // Hz
  powerFactor: number; // 0-1
  efficiency: number; // 0-1
  energyConsumed: number; // Wh
}

// Campo magnético e indução
export interface MagneticStatus {
  fieldStrength: number; // A/m
  fluxDensity: number; // T (Tesla)
  inductorCurrent: number; // A
  couplingEfficiency: number; // 0-1
  eddyCurrentLoss: number; // W
}

// Sistemas de segurança
export interface SafetyStatus {
  overheatingRisk: 'low' | 'medium' | 'high' | 'critical';
  voltageStability: 'stable' | 'fluctuating' | 'unstable';
  currentOverload: boolean;
  emergencyStop: boolean;
  coolingSystemStatus: 'normal' | 'warning' | 'failure';
  lastSafetyCheck: Date;
}

// Propriedades completas do material
export interface MaterialProperties {
  id: string;
  name: string;
  nozzle: string;
  meltingTemperature: number; // °C
  flowRate: 'slow' | 'medium' | 'fast';
  coolingType: 'gradual' | 'normal' | 'controlled';
  heatingTime: number; // segundos
  color: string;
  currentTemperature: number;
  status: 'standby' | 'heating' | 'ready' | 'extruding' | 'cooling';
  physicalProperties: PhysicalProperties;
  optimalPower: number; // W
  optimalFrequency: number; // Hz
  safetyLimits: {
    maxTemperature: number; // °C
    maxPower: number; // W
    maxCurrent: number; // A
  };
}

// Status completo do bico/indutor
export interface InductionNozzleStatus {
  id: string;
  temperature: number;
  targetTemperature: number;
  status: 'idle' | 'heating' | 'ready' | 'extruding' | 'cooling' | 'error';
  material?: string;
  electrical: ElectricalStatus;
  magnetic: MagneticStatus;
  safety: SafetyStatus;
  coilTemperature: number; // Temperatura da bobina
  coilResistance: number; // Ω
  lastMaintenance: Date;
}

// Monitoramento do reservatório
export interface ReservoirStatus {
  id: string;
  materialLevel: number; // 0-100%
  temperature: number; // °C
  pressure: number; // Pa
  viscosity: number; // Pa·s
  flowRate: number; // kg/s
  contamination: number; // 0-100%
}

// Sistema de resfriamento
export interface CoolingSystem {
  waterFlow: number; // L/min
  waterTemperature: number; // °C
  coolantPressure: number; // Pa
  fanSpeed: number; // RPM
  heatExchangerEfficiency: number; // 0-1
}

export interface PrintModel {
  id: string;
  name: string;
  description: string;
  materialSequence: string[];
  estimatedLayers: number;
  estimatedTime: number; // segundos
  complexity: 'simple' | 'medium' | 'complex';
  estimatedEnergy: number; // Wh
}

export interface PrintProgress {
  currentLayer: number;
  totalLayers: number;
  currentMaterial: string;
  progress: number; // 0-100
  timeElapsed: number;
  timeRemaining: number;
  energyConsumed: number; // Wh
  estimatedTotalEnergy: number; // Wh
  averagePower: number; // W
}

// Alertas do sistema
export interface SystemAlert {
  id: string;
  type: 'warning' | 'error' | 'critical';
  category: 'thermal' | 'electrical' | 'magnetic' | 'safety' | 'mechanical';
  message: string;
  timestamp: Date;
  acknowledged: boolean;
  source: string; // ID do componente
}

export interface SimulationState {
  isRunning: boolean;
  isPaused: boolean;
  selectedModel?: PrintModel;
  selectedMaterials: string[];
  nozzles: InductionNozzleStatus[];
  reservoirs: ReservoirStatus[];
  coolingSystem: CoolingSystem;
  progress: PrintProgress;
  alerts: SystemAlert[];
  totalPowerConsumption: number; // W
  systemEfficiency: number; // 0-1
  ambientTemperature: number; // °C
  operatingTime: number; // segundos
}

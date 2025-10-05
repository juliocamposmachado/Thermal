// data/materials.ts
import { MaterialProperties, PrintModel, PhysicalProperties } from '@/types/materials';

// Propriedades físicas reais dos materiais
const STEEL_PROPERTIES: PhysicalProperties = {
  density: 8000, // kg/m³
  specificHeat: 500, // J/(kg·K)
  thermalConductivity: 16, // W/(m·K)
  electricalResistivity: 7.2e-7, // Ω·m
  magneticPermeability: 4 * Math.PI * 1e-7 * 200, // H/m (ferromagnético)
  curieTempperature: 770, // °C
  thermalExpansion: 17e-6 // 1/K
};

const ALUMINUM_PROPERTIES: PhysicalProperties = {
  density: 2700, // kg/m³
  specificHeat: 897, // J/(kg·K)
  thermalConductivity: 237, // W/(m·K)
  electricalResistivity: 2.8e-8, // Ω·m
  magneticPermeability: 4 * Math.PI * 1e-7, // H/m (paramágnetico)
  thermalExpansion: 23e-6 // 1/K
};

const GLASS_PROPERTIES: PhysicalProperties = {
  density: 2500, // kg/m³
  specificHeat: 840, // J/(kg·K)
  thermalConductivity: 1.4, // W/(m·K)
  electricalResistivity: 1e12, // Ω·m (isolante)
  magneticPermeability: 4 * Math.PI * 1e-7, // H/m (diamagnético)
  thermalExpansion: 9e-6 // 1/K
};

const BRONZE_PROPERTIES: PhysicalProperties = {
  density: 8800, // kg/m³
  specificHeat: 380, // J/(kg·K)
  thermalConductivity: 120, // W/(m·K)
  electricalResistivity: 1.5e-7, // Ω·m
  magneticPermeability: 4 * Math.PI * 1e-7, // H/m (paramágnetico)
  thermalExpansion: 18e-6 // 1/K
};

const COPPER_PROPERTIES: PhysicalProperties = {
  density: 8960, // kg/m³
  specificHeat: 385, // J/(kg·K)
  thermalConductivity: 401, // W/(m·K)
  electricalResistivity: 1.7e-8, // Ω·m
  magneticPermeability: 4 * Math.PI * 1e-7, // H/m (diamagnético)
  thermalExpansion: 16.5e-6 // 1/K
};

const RESIN_PROPERTIES: PhysicalProperties = {
  density: 1200, // kg/m³
  specificHeat: 1670, // J/(kg·K)
  thermalConductivity: 0.2, // W/(m·K)
  electricalResistivity: 1e14, // Ω·m (isolante)
  magneticPermeability: 4 * Math.PI * 1e-7, // H/m (diamagnético)
  thermalExpansion: 60e-6 // 1/K
};

export const MATERIALS: Record<string, MaterialProperties> = {
  steel: {
    id: 'steel',
    name: 'Aço Inoxidável',
    nozzle: 'Nozzle A',
    meltingTemperature: 1450,
    flowRate: 'slow',
    coolingType: 'gradual',
    heatingTime: 8,
    color: '#C0C0C0',
    currentTemperature: 25,
    status: 'standby',
    physicalProperties: STEEL_PROPERTIES,
    optimalPower: 15000, // W
    optimalFrequency: 25000, // Hz
    safetyLimits: {
      maxTemperature: 1600, // °C
      maxPower: 20000, // W
      maxCurrent: 85 // A
    }
  },
  aluminum: {
    id: 'aluminum',
    name: 'Alumínio',
    nozzle: 'Nozzle B',
    meltingTemperature: 660,
    flowRate: 'medium',
    coolingType: 'normal',
    heatingTime: 5,
    color: '#A8A8A8',
    currentTemperature: 25,
    status: 'standby',
    physicalProperties: ALUMINUM_PROPERTIES,
    optimalPower: 8000, // W
    optimalFrequency: 50000, // Hz
    safetyLimits: {
      maxTemperature: 750, // °C
      maxPower: 12000, // W
      maxCurrent: 60 // A
    }
  },
  glass: {
    id: 'glass',
    name: 'Vidro',
    nozzle: 'Nozzle C',
    meltingTemperature: 1400,
    flowRate: 'slow',
    coolingType: 'controlled',
    heatingTime: 10,
    color: '#87CEEB',
    currentTemperature: 25,
    status: 'standby',
    physicalProperties: GLASS_PROPERTIES,
    optimalPower: 12000, // W
    optimalFrequency: 15000, // Hz
    safetyLimits: {
      maxTemperature: 1500, // °C
      maxPower: 16000, // W
      maxCurrent: 70 // A
    }
  },
  glass_green: {
    id: 'glass_green',
    name: 'Vidro Verde',
    nozzle: 'Nozzle C',
    meltingTemperature: 1400,
    flowRate: 'slow',
    coolingType: 'controlled',
    heatingTime: 10,
    color: '#90EE90',
    currentTemperature: 25,
    status: 'standby',
    physicalProperties: GLASS_PROPERTIES,
    optimalPower: 12000, // W
    optimalFrequency: 15000, // Hz
    safetyLimits: {
      maxTemperature: 1500, // °C
      maxPower: 16000, // W
      maxCurrent: 70 // A
    }
  },
  resin: {
    id: 'resin',
    name: 'Resina Colorida',
    nozzle: 'Nozzle D',
    meltingTemperature: 200,
    flowRate: 'fast',
    coolingType: 'normal',
    heatingTime: 2,
    color: '#FF69B4',
    currentTemperature: 25,
    status: 'standby',
    physicalProperties: RESIN_PROPERTIES,
    optimalPower: 2000, // W
    optimalFrequency: 100000, // Hz
    safetyLimits: {
      maxTemperature: 300, // °C
      maxPower: 3000, // W
      maxCurrent: 15 // A
    }
  },
  bronze: {
    id: 'bronze',
    name: 'Bronze',
    nozzle: 'Nozzle E',
    meltingTemperature: 950,
    flowRate: 'medium',
    coolingType: 'gradual',
    heatingTime: 6,
    color: '#CD7F32',
    currentTemperature: 25,
    status: 'standby',
    physicalProperties: BRONZE_PROPERTIES,
    optimalPower: 10000, // W
    optimalFrequency: 30000, // Hz
    safetyLimits: {
      maxTemperature: 1100, // °C
      maxPower: 14000, // W
      maxCurrent: 65 // A
    }
  },
  copper: {
    id: 'copper',
    name: 'Cobre',
    nozzle: 'Nozzle F',
    meltingTemperature: 1085,
    flowRate: 'medium',
    coolingType: 'normal',
    heatingTime: 6,
    color: '#B87333',
    currentTemperature: 25,
    status: 'standby',
    physicalProperties: COPPER_PROPERTIES,
    optimalPower: 12000, // W
    optimalFrequency: 40000, // Hz
    safetyLimits: {
      maxTemperature: 1200, // °C
      maxPower: 16000, // W
      maxCurrent: 75 // A
    }
  }
};

export const PRINT_MODELS: Record<string, PrintModel> = {
  smart_glasses: {
    id: 'smart_glasses',
    name: 'Óculos Inteligentes',
    description: 'Óculos com armação de alumínio, lentes de vidro e componentes eletrônicos integrados',
    materialSequence: ['aluminum', 'electrical_traces', 'glass', 'resin'],
    estimatedLayers: 15,
    estimatedTime: 180, // 3 minutos para demonstração
    complexity: 'complex' as const,
    estimatedEnergy: 850 // Wh
  },
  decorative_pendant: {
    id: 'decorative_pendant',
    name: 'Pingente Decorativo',
    description: 'Pingente em aço inoxidável com detalhes em resina colorida',
    materialSequence: ['steel', 'resin'],
    estimatedLayers: 8,
    estimatedTime: 120,
    complexity: 'medium' as const,
    estimatedEnergy: 420 // Wh
  },
  complex_jewelry: {
    id: 'complex_jewelry',
    name: 'Joia Multi-Material',
    description: 'Joia elaborada combinando metais e vidro colorido',
    materialSequence: ['bronze', 'glass_green', 'copper', 'resin'],
    estimatedLayers: 20,
    estimatedTime: 300,
    complexity: 'complex' as const,
    estimatedEnergy: 1200 // Wh
  },
  electronic_case: {
    id: 'electronic_case',
    name: 'Case Eletrônico',
    description: 'Case para componentes eletrônicos com trilhas condutoras integradas',
    materialSequence: ['aluminum', 'electrical_traces', 'components'],
    estimatedLayers: 12,
    estimatedTime: 150,
    complexity: 'medium' as const,
    estimatedEnergy: 520 // Wh
  },
  artistic_vase: {
    id: 'artistic_vase',
    name: 'Vaso Artístico',
    description: 'Vaso artístico com vidro transparente e detalhes em vidro verde',
    materialSequence: ['glass', 'glass_green'],
    estimatedLayers: 25,
    estimatedTime: 400,
    complexity: 'complex' as const,
    estimatedEnergy: 980 // Wh
  },
  custom_tool: {
    id: 'custom_tool',
    name: 'Ferramenta Personalizada',
    description: 'Ferramenta híbrida com cabo em alumínio e ponta em aço',
    materialSequence: ['aluminum', 'steel'],
    estimatedLayers: 10,
    estimatedTime: 140,
    complexity: 'simple' as const,
    estimatedEnergy: 380 // Wh
  }
};

export const SPECIAL_COMPONENTS = {
  electrical_traces: {
    name: 'Trilhas Elétricas',
    description: 'Circuitos condutores integrados',
    processingTime: 3
  },
  components: {
    name: 'Componentes Eletrônicos',
    description: 'Inserção de componentes eletrônicos',
    processingTime: 2
  }
};

// Função para obter material por ID
export const getMaterial = (id: string): MaterialProperties | undefined => {
  return MATERIALS[id];
};

// Função para obter modelo por ID
export const getModel = (id: string): PrintModel | undefined => {
  return PRINT_MODELS[id];
};

// Cálculos físicos de aquecimento por indução
export const calculateInductionHeating = (material: MaterialProperties, volume: number): {
  heatingTime: number;
  powerRequired: number;
  efficiency: number;
  energyConsumption: number;
} => {
  const { physicalProperties, meltingTemperature } = material;
  const deltaT = meltingTemperature - 25; // Diferença de temperatura
  const mass = volume * physicalProperties.density; // kg
  
  // Energia necessária para aquecer (Q = m * c * ΔT)
  const energyRequired = mass * physicalProperties.specificHeat * deltaT; // J
  
  // Potência baseada na resistência elétrica e permeabilidade magnética
  const resistivityFactor = Math.sqrt(1 / physicalProperties.electricalResistivity);
  const permeabilityFactor = physicalProperties.magneticPermeability / (4 * Math.PI * 1e-7);
  
  // Eficiência de acoplamento magnético (ferromagnéticos são mais eficientes)
  const efficiency = material.physicalProperties.curieTempperature ? 0.85 : 0.65;
  
  // Potência calculada considerando as propriedades do material
  const powerRequired = material.optimalPower * (resistivityFactor * permeabilityFactor * 0.1);
  
  // Tempo de aquecimento real considerando perdas térmicas
  const thermalLossFactor = 1 + (physicalProperties.thermalConductivity / 100);
  const heatingTime = (energyRequired / (powerRequired * efficiency)) * thermalLossFactor;
  
  return {
    heatingTime,
    powerRequired,
    efficiency,
    energyConsumption: energyRequired / 3600000 // Wh
  };
};

// Calcular parâmetros de segurança
export const calculateSafetyParameters = (material: MaterialProperties, currentPower: number, currentTemp: number) => {
  const tempRatio = currentTemp / material.safetyLimits.maxTemperature;
  const powerRatio = currentPower / material.safetyLimits.maxPower;
  
  let overheatingRisk: 'low' | 'medium' | 'high' | 'critical' = 'low';
  
  if (tempRatio > 0.95 || powerRatio > 0.95) overheatingRisk = 'critical';
  else if (tempRatio > 0.85 || powerRatio > 0.85) overheatingRisk = 'high';
  else if (tempRatio > 0.70 || powerRatio > 0.70) overheatingRisk = 'medium';
  
  const voltageStability = powerRatio > 0.90 ? 'unstable' : powerRatio > 0.75 ? 'fluctuating' : 'stable';
  
  return {
    overheatingRisk,
    voltageStability,
    currentOverload: currentPower > material.safetyLimits.maxPower,
    thermalStress: tempRatio,
    powerStress: powerRatio
  };
};

// Cálculo de campo magnético
export const calculateMagneticField = (material: MaterialProperties, current: number): {
  fieldStrength: number;
  fluxDensity: number;
  couplingEfficiency: number;
  eddyCurrentLoss: number;
} => {
  const coilTurns = 8; // Bobina com 8 espiras
  const coilRadius = 0.025; // 25mm de raio
  
  // Campo magnético no centro da bobina (A/m)
  const fieldStrength = (coilTurns * current) / (2 * coilRadius);
  
  // Densidade de fluxo magnético (Tesla)
  const fluxDensity = material.physicalProperties.magneticPermeability * fieldStrength;
  
  // Eficiência de acoplamento (ferromagnéticos > paramágneticos > diamagnéticos)
  let couplingEfficiency = 0.3; // Padrão para diamagnéticos
  if (material.physicalProperties.curieTempperature) {
    couplingEfficiency = 0.85; // Ferromagnéticos
  } else if (material.physicalProperties.magneticPermeability > 4 * Math.PI * 1e-7) {
    couplingEfficiency = 0.6; // Paramágneticos
  }
  
  // Perdas por correntes parasitas (proporcional ao quadrado da freq e condutividade)
  const frequency = material.optimalFrequency;
  const conductivity = 1 / material.physicalProperties.electricalResistivity;
  const eddyCurrentLoss = 0.001 * Math.pow(frequency / 1000, 2) * conductivity * Math.pow(fluxDensity, 2);
  
  return {
    fieldStrength,
    fluxDensity,
    couplingEfficiency,
    eddyCurrentLoss
  };
};

// Função para calcular tempo estimado baseado nos materiais
export const calculateEstimatedTime = (materialSequence: string[], layers: number): number => {
  let totalTime = 0;
  const layersPerMaterial = Math.ceil(layers / materialSequence.length);
  const volume = 0.001; // 1 cm³ por camada (estimativa)
  
  materialSequence.forEach(materialId => {
    const material = MATERIALS[materialId];
    if (material) {
      const heating = calculateInductionHeating(material, volume);
      totalTime += heating.heatingTime * layersPerMaterial;
    } else {
      // Componentes especiais
      const specialTimes = {
        electrical_traces: 3,
        components: 2
      } as Record<string, number>;
      totalTime += (specialTimes[materialId] || 5) * layersPerMaterial;
    }
  });

  return totalTime;
};

// Calcular potência total do sistema
export const calculateSystemPower = (activeMaterials: string[]): number => {
  return activeMaterials.reduce((total, materialId) => {
    const material = MATERIALS[materialId];
    return total + (material ? material.optimalPower : 0);
  }, 0);
};

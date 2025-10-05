// data/materials.ts
import { MaterialProperties, PrintModel } from '@/types/materials';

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
    status: 'standby'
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
    status: 'standby'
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
    status: 'standby'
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
    status: 'standby'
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
    status: 'standby'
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
    status: 'standby'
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
    status: 'standby'
  }
};

export const PRINT_MODELS: Record<string, PrintModel> = {
  smart_glasses: {
    id: 'smart_glasses',
    name: 'Óculos Inteligentes',
    description: 'Óculos com armação de alumínio, lentes de vidro e componentes eletrônicos integrados',
    materialSequence: ['aluminum', 'electrical_traces', 'glass', 'resin'],
    estimatedLayers: 15,
    estimatedTime: 180 // 3 minutos para demonstração
  },
  decorative_pendant: {
    id: 'decorative_pendant',
    name: 'Pingente Decorativo',
    description: 'Pingente em aço inoxidável com detalhes em resina colorida',
    materialSequence: ['steel', 'resin'],
    estimatedLayers: 8,
    estimatedTime: 120
  },
  complex_jewelry: {
    id: 'complex_jewelry',
    name: 'Joia Multi-Material',
    description: 'Joia elaborada combinando metais e vidro colorido',
    materialSequence: ['bronze', 'glass_green', 'copper', 'resin'],
    estimatedLayers: 20,
    estimatedTime: 300
  },
  electronic_case: {
    id: 'electronic_case',
    name: 'Case Eletrônico',
    description: 'Case para componentes eletrônicos com trilhas condutoras integradas',
    materialSequence: ['aluminum', 'electrical_traces', 'components'],
    estimatedLayers: 12,
    estimatedTime: 150
  },
  artistic_vase: {
    id: 'artistic_vase',
    name: 'Vaso Artístico',
    description: 'Vaso artístico com vidro transparente e detalhes em vidro verde',
    materialSequence: ['glass', 'glass_green'],
    estimatedLayers: 25,
    estimatedTime: 400
  },
  custom_tool: {
    id: 'custom_tool',
    name: 'Ferramenta Personalizada',
    description: 'Ferramenta híbrida com cabo em alumínio e ponta em aço',
    materialSequence: ['aluminum', 'steel'],
    estimatedLayers: 10,
    estimatedTime: 140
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

// Função para calcular tempo estimado baseado nos materiais
export const calculateEstimatedTime = (materialSequence: string[], layers: number): number => {
  const timePerLayer = {
    steel: 15,
    aluminum: 8,
    glass: 20,
    glass_green: 20,
    bronze: 12,
    copper: 10,
    resin: 5,
    electrical_traces: 3,
    components: 2
  } as Record<string, number>;

  let totalTime = 0;
  const layersPerMaterial = Math.ceil(layers / materialSequence.length);
  
  materialSequence.forEach(materialId => {
    const timePerMaterialLayer = timePerLayer[materialId] || 5;
    totalTime += timePerMaterialLayer * layersPerMaterial;
  });

  return totalTime;
};
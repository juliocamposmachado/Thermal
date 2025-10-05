// types/materials.ts
export interface MaterialProperties {
  id: string;
  name: string;
  nozzle: string;
  meltingTemperature: number; // em Celsius
  flowRate: 'slow' | 'medium' | 'fast';
  coolingType: 'gradual' | 'normal' | 'controlled';
  heatingTime: number; // segundos
  color: string;
  currentTemperature: number;
  status: 'standby' | 'heating' | 'ready' | 'extruding' | 'cooling';
}

export interface PrintModel {
  id: string;
  name: string;
  description: string;
  materialSequence: string[];
  estimatedLayers: number;
  estimatedTime: number; // em segundos
}

export interface NozzleStatus {
  id: string;
  temperature: number;
  targetTemperature: number;
  status: 'idle' | 'heating' | 'ready' | 'extruding';
  material?: string;
}

export interface PrintProgress {
  currentLayer: number;
  totalLayers: number;
  currentMaterial: string;
  progress: number; // 0-100
  timeElapsed: number;
  timeRemaining: number;
}

export interface SimulationState {
  isRunning: boolean;
  isPaused: boolean;
  selectedModel?: PrintModel;
  selectedMaterials: string[];
  nozzles: NozzleStatus[];
  progress: PrintProgress;
}
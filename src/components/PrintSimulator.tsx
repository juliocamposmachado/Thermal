'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Square, Settings, Layers, Clock } from 'lucide-react';
import { ThermalGauge } from './ThermalGauge';
import { MATERIALS, PRINT_MODELS, getMaterial, getModel } from '@/data/materials';

// Tipo simplificado para nozzles na simulação
interface SimpleNozzle {
  id: string;
  temperature: number;
  targetTemperature: number;
  status: 'idle' | 'heating' | 'ready' | 'extruding';
  material?: string;
}

// Estado simplificado para simulação
interface SimpleSimulationState {
  isRunning: boolean;
  isPaused: boolean;
  selectedModel?: {
    id: string;
    name: string;
    description: string;
    materialSequence: string[];
    estimatedLayers: number;
    estimatedTime: number;
  };
  selectedMaterials: string[];
  nozzles: SimpleNozzle[];
  progress: {
    currentLayer: number;
    totalLayers: number;
    currentMaterial: string;
    progress: number;
    timeElapsed: number;
    timeRemaining: number;
  };
}

export const PrintSimulator: React.FC = () => {
  const [simulationState, setSimulationState] = useState<SimpleSimulationState>({
    isRunning: false,
    isPaused: false,
    selectedModel: undefined,
    selectedMaterials: [],
    nozzles: [],
    progress: {
      currentLayer: 0,
      totalLayers: 0,
      currentMaterial: '',
      progress: 0,
      timeElapsed: 0,
      timeRemaining: 0
    }
  });

  const [selectedModelId, setSelectedModelId] = useState<string>('smart_glasses');

  // Inicializar bicos
  useEffect(() => {
    const initialNozzles: SimpleNozzle[] = [
      { id: 'Nozzle A', temperature: 25, targetTemperature: 0, status: 'idle' as const },
      { id: 'Nozzle B', temperature: 25, targetTemperature: 0, status: 'idle' as const },
      { id: 'Nozzle C', temperature: 25, targetTemperature: 0, status: 'idle' as const },
      { id: 'Nozzle D', temperature: 25, targetTemperature: 0, status: 'idle' as const },
      { id: 'Nozzle E', temperature: 25, targetTemperature: 0, status: 'idle' as const },
      { id: 'Nozzle F', temperature: 25, targetTemperature: 0, status: 'idle' as const }
    ];

    setSimulationState(prev => ({
      ...prev,
      nozzles: initialNozzles
    }));
  }, []);

  // Selecionar modelo
  const selectModel = (modelId: string) => {
    const model = getModel(modelId);
    if (!model) return;

    setSelectedModelId(modelId);
    setSimulationState(prev => ({
      ...prev,
      selectedModel: model,
      selectedMaterials: model.materialSequence,
      progress: {
        ...prev.progress,
        totalLayers: model.estimatedLayers,
        timeRemaining: model.estimatedTime
      }
    }));
  };

  // Iniciar simulação
  const startSimulation = async () => {
    if (!simulationState.selectedModel) return;

    setSimulationState(prev => ({ ...prev, isRunning: true, isPaused: false }));

    // Fase 1: Pré-aquecimento
    await preHeatNozzles();
    
    // Fase 2: Simulação de impressão
    await runPrintSimulation();
  };

  // Pré-aquecimento dos bicos
  const preHeatNozzles = async () => {
    if (!simulationState.selectedModel) return;

    const materialsToHeat = simulationState.selectedModel.materialSequence
      .filter(matId => MATERIALS[matId])
      .map(matId => MATERIALS[matId]);

    // Aquecer bicos simultaneamente
    const heatingPromises = materialsToHeat.map(async (material) => {
      const nozzleId = material.nozzle;
      
      // Definir temperatura alvo
      setSimulationState(prev => ({
        ...prev,
        nozzles: prev.nozzles.map(n => 
          n.id === nozzleId 
            ? { ...n, targetTemperature: material.meltingTemperature, status: 'heating', material: material.name }
            : n
        )
      }));

      // Simular aquecimento gradual
      const heatingInterval = setInterval(() => {
        setSimulationState(prev => ({
          ...prev,
          nozzles: prev.nozzles.map(n => {
            if (n.id === nozzleId && n.temperature < material.meltingTemperature) {
              const increment = Math.random() * 30 + 20; // 20-50°C por segundo
              const newTemp = Math.min(n.temperature + increment, material.meltingTemperature);
              const isReady = newTemp >= material.meltingTemperature - 10;
              
              return {
                ...n,
                temperature: newTemp,
                status: isReady ? 'ready' : 'heating'
              };
            }
            return n;
          })
        }));
      }, 800);

      // Parar quando atingir temperatura
      return new Promise<void>((resolve) => {
        const checkTemp = () => {
          setSimulationState(prev => {
            const nozzle = prev.nozzles.find(n => n.id === nozzleId);
            if (nozzle && nozzle.temperature >= material.meltingTemperature - 10) {
              clearInterval(heatingInterval);
              resolve();
            } else {
              setTimeout(checkTemp, 100);
            }
            return prev;
          });
        };
        checkTemp();
      });
    });

    await Promise.all(heatingPromises);
  };

  // Executar simulação de impressão
  const runPrintSimulation = async () => {
    if (!simulationState.selectedModel) return;

    const totalLayers = simulationState.selectedModel.estimatedLayers;
    const materialSequence = simulationState.selectedModel.materialSequence;
    const layersPerMaterial = Math.ceil(totalLayers / materialSequence.length);

    let currentLayer = 0;
    const startTime = Date.now();

    for (const materialId of materialSequence) {
      const material = getMaterial(materialId);
      if (!material) continue;

      // Ativar bico para extrusão
      setSimulationState(prev => ({
        ...prev,
        nozzles: prev.nozzles.map(n => 
          n.material === material.name ? { ...n, status: 'extruding' } : n
        ),
        progress: {
          ...prev.progress,
          currentMaterial: material.name
        }
      }));

      // Simular camadas deste material
      for (let layer = 0; layer < layersPerMaterial && currentLayer < totalLayers; layer++) {
        if (!simulationState.isRunning) break;

        currentLayer++;
        const progress = (currentLayer / totalLayers) * 100;
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const remaining = Math.max(0, simulationState.selectedModel.estimatedTime - elapsed);

        setSimulationState(prev => ({
          ...prev,
          progress: {
            ...prev.progress,
            currentLayer,
            progress,
            timeElapsed: elapsed,
            timeRemaining: remaining
          }
        }));

        // Aguardar tempo da camada
        await new Promise(resolve => setTimeout(resolve, 2000));
      }

      // Desativar bico após material
      setSimulationState(prev => ({
        ...prev,
        nozzles: prev.nozzles.map(n => 
          n.material === material.name ? { ...n, status: 'ready' } : n
        )
      }));
    }

    // Finalizar simulação
    setSimulationState(prev => ({ ...prev, isRunning: false }));
  };

  const pauseSimulation = () => {
    setSimulationState(prev => ({ ...prev, isPaused: !prev.isPaused }));
  };

  const stopSimulation = () => {
    setSimulationState(prev => ({
      ...prev,
      isRunning: false,
      isPaused: false,
      progress: { ...prev.progress, currentLayer: 0, progress: 0, timeElapsed: 0 }
    }));
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          🔥 Simulador de Impressão 3D Multimateriais
        </h1>
        <p className="text-gray-600">
          Simulação em tempo real com monitoramento térmico avançado
        </p>
      </div>

      {/* Controles principais */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Seleção de modelo */}
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-700">Modelo:</label>
            <select
              value={selectedModelId}
              onChange={(e) => selectModel(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={simulationState.isRunning}
            >
              {Object.entries(PRINT_MODELS).map(([id, model]) => (
                <option key={id} value={id}>{model.name}</option>
              ))}
            </select>
          </div>

          {/* Controles de simulação */}
          <div className="flex items-center gap-2">
            <button
              onClick={startSimulation}
              disabled={simulationState.isRunning}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4 mr-2" />
              Iniciar
            </button>
            <button
              onClick={pauseSimulation}
              disabled={!simulationState.isRunning}
              className="flex items-center px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Pause className="w-4 h-4 mr-2" />
              {simulationState.isPaused ? 'Retomar' : 'Pausar'}
            </button>
            <button
              onClick={stopSimulation}
              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              <Square className="w-4 h-4 mr-2" />
              Parar
            </button>
          </div>
        </div>

        {/* Informações do modelo selecionado */}
        {simulationState.selectedModel && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {simulationState.selectedModel.name}
            </h3>
            <p className="text-gray-600 mb-4">{simulationState.selectedModel.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center">
                <Layers className="w-5 h-5 text-blue-500 mr-2" />
                <span className="text-sm">
                  <strong>{simulationState.selectedModel.estimatedLayers}</strong> camadas
                </span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-green-500 mr-2" />
                <span className="text-sm">
                  <strong>{formatTime(simulationState.selectedModel.estimatedTime)}</strong> estimado
                </span>
              </div>
              <div className="flex items-center">
                <Settings className="w-5 h-5 text-purple-500 mr-2" />
                <span className="text-sm">
                  <strong>{simulationState.selectedModel.materialSequence.length}</strong> materiais
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Status da simulação */}
      {simulationState.isRunning && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Status da Impressão</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">
                {simulationState.progress.currentLayer}
              </div>
              <div className="text-sm text-gray-500">Camada Atual</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {simulationState.progress.progress.toFixed(1)}%
              </div>
              <div className="text-sm text-gray-500">Progresso</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">
                {formatTime(simulationState.progress.timeElapsed)}
              </div>
              <div className="text-sm text-gray-500">Tempo Decorrido</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">
                {formatTime(simulationState.progress.timeRemaining)}
              </div>
              <div className="text-sm text-gray-500">Tempo Restante</div>
            </div>
          </div>

          {/* Barra de progresso */}
          <div className="mt-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Material atual: {simulationState.progress.currentMaterial}</span>
              <span>{simulationState.progress.progress.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${simulationState.progress.progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Relógios térmicos */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          🌡️ Monitoramento Térmico dos Bicos
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {simulationState.nozzles.map((nozzle) => {
            const material = Object.values(MATERIALS).find(m => m.nozzle === nozzle.id);
            return (
              <ThermalGauge
                key={nozzle.id}
                nozzleId={nozzle.id}
                currentTemperature={nozzle.temperature}
                targetTemperature={nozzle.targetTemperature}
                status={nozzle.status}
                material={nozzle.material}
                materialColor={material?.color}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
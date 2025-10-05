'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Thermometer } from 'lucide-react';

interface ThermalGaugeProps {
  nozzleId: string;
  currentTemperature: number;
  targetTemperature: number;
  material?: string;
  status: 'idle' | 'heating' | 'ready' | 'extruding';
  materialColor?: string;
}

export const ThermalGauge: React.FC<ThermalGaugeProps> = ({
  nozzleId,
  currentTemperature,
  targetTemperature,
  material,
  status,
  materialColor = '#666'
}) => {
  // Calcular progresso da temperatura (0-100%)
  const tempProgress = Math.min((currentTemperature / Math.max(targetTemperature, 100)) * 100, 100);
  
  // Cores baseadas no status
  const getStatusColor = () => {
    switch (status) {
      case 'heating': return 'text-orange-500';
      case 'ready': return 'text-green-500';
      case 'extruding': return 'text-blue-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'heating': return 'Aquecendo';
      case 'ready': return 'Pronto';
      case 'extruding': return 'Extrudindo';
      default: return 'Parado';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">{nozzleId}</h3>
        <div className={`flex items-center ${getStatusColor()}`}>
          {status === 'heating' && <Flame className="w-5 h-5 mr-1" />}
          {status !== 'heating' && <Thermometer className="w-5 h-5 mr-1" />}
          <span className="text-sm font-medium">{getStatusText()}</span>
        </div>
      </div>

      {/* Gauge Visual */}
      <div className="relative w-32 h-32 mx-auto mb-4">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#e5e7eb"
            strokeWidth="8"
            fill="transparent"
          />
          
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            stroke={status === 'heating' ? '#f97316' : status === 'ready' ? '#10b981' : '#6b7280'}
            strokeWidth="8"
            fill="transparent"
            strokeLinecap="round"
            style={{
              strokeDasharray: `${tempProgress * 2.51}, 251.2`
            }}
            initial={{ strokeDasharray: "0, 251.2" }}
            animate={{ strokeDasharray: `${tempProgress * 2.51}, 251.2` }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </svg>

        {/* Temperature display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            className="text-2xl font-bold text-gray-800"
            animate={{ scale: status === 'heating' ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 2, repeat: status === 'heating' ? Infinity : 0 }}
          >
            {currentTemperature.toFixed(0)}°C
          </motion.div>
          <div className="text-xs text-gray-500">
            / {targetTemperature}°C
          </div>
        </div>
      </div>

      {/* Material info */}
      {material && (
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <div 
              className="w-4 h-4 rounded-full mr-2"
              style={{ backgroundColor: materialColor }}
            />
            <span className="text-sm font-medium text-gray-700">
              {material}
            </span>
          </div>
          <div className="text-xs text-gray-500">
            Material ativo
          </div>
        </div>
      )}

      {/* Progress bar */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progresso</span>
          <span>{tempProgress.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className={`h-2 rounded-full ${
              status === 'heating' ? 'bg-orange-500' : 
              status === 'ready' ? 'bg-green-500' : 
              'bg-gray-500'
            }`}
            initial={{ width: '0%' }}
            animate={{ width: `${tempProgress}%` }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
};
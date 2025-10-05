'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Activity, Power, AlertTriangle } from 'lucide-react';
import { ElectricalStatus } from '@/types/materials';

interface ElectricalGaugeProps {
  nozzleId: string;
  electrical: ElectricalStatus;
  safetyLimits: {
    maxPower: number;
    maxCurrent: number;
  };
  status: 'idle' | 'heating' | 'ready' | 'extruding' | 'cooling' | 'error';
}

export const ElectricalGauge: React.FC<ElectricalGaugeProps> = ({
  nozzleId,
  electrical,
  safetyLimits,
  status
}) => {
  const powerPercentage = (electrical.power / safetyLimits.maxPower) * 100;
  const currentPercentage = (electrical.current / safetyLimits.maxCurrent) * 100;
  const voltageNormalized = electrical.voltage / 240; // 240V base
  
  const getPowerColor = () => {
    if (powerPercentage > 90) return '#ef4444'; // red-500
    if (powerPercentage > 70) return '#f97316'; // orange-500
    if (powerPercentage > 50) return '#eab308'; // yellow-500
    return '#10b981'; // green-500
  };

  const getCurrentColor = () => {
    if (currentPercentage > 90) return '#ef4444';
    if (currentPercentage > 70) return '#f97316';
    return '#3b82f6'; // blue-500
  };

  const formatFrequency = (freq: number) => {
    if (freq >= 1000) return `${(freq / 1000).toFixed(1)}kHz`;
    return `${freq}Hz`;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800 flex items-center">
          <Zap className="w-5 h-5 mr-2 text-yellow-500" />
          {nozzleId}
        </h3>
        {(powerPercentage > 90 || currentPercentage > 90) && (
          <AlertTriangle className="w-5 h-5 text-red-500" />
        )}
      </div>

      {/* Main Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Voltage */}
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            {electrical.voltage.toFixed(1)}V
          </div>
          <div className="text-xs text-gray-500">Voltagem</div>
        </div>

        {/* Current */}
        <div className="text-center">
          <div 
            className="text-2xl font-bold"
            style={{ color: getCurrentColor() }}
          >
            {electrical.current.toFixed(1)}A
          </div>
          <div className="text-xs text-gray-500">Corrente</div>
        </div>
      </div>

      {/* Power Gauge */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span className="flex items-center">
            <Power className="w-4 h-4 mr-1" />
            Potência
          </span>
          <span>{electrical.power.toFixed(0)}W</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <motion.div
            className="h-3 rounded-full"
            style={{ backgroundColor: getPowerColor() }}
            initial={{ width: '0%' }}
            animate={{ width: `${Math.min(powerPercentage, 100)}%` }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </div>
        <div className="text-xs text-gray-500 mt-1">
          {powerPercentage.toFixed(1)}% do limite ({safetyLimits.maxPower}W)
        </div>
      </div>

      {/* Current Gauge */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span className="flex items-center">
            <Activity className="w-4 h-4 mr-1" />
            Corrente
          </span>
          <span>{electrical.current.toFixed(1)}A</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="h-2 rounded-full"
            style={{ backgroundColor: getCurrentColor() }}
            initial={{ width: '0%' }}
            animate={{ width: `${Math.min(currentPercentage, 100)}%` }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </div>
        <div className="text-xs text-gray-500 mt-1">
          Limite: {safetyLimits.maxCurrent}A
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="text-center p-2 bg-gray-50 rounded">
          <div className="font-semibold text-purple-600">
            {formatFrequency(electrical.frequency)}
          </div>
          <div className="text-gray-500">Frequência</div>
        </div>

        <div className="text-center p-2 bg-gray-50 rounded">
          <div className="font-semibold text-green-600">
            {electrical.powerFactor.toFixed(2)}
          </div>
          <div className="text-gray-500">Fator Pot.</div>
        </div>

        <div className="text-center p-2 bg-gray-50 rounded">
          <div className="font-semibold text-orange-600">
            {(electrical.efficiency * 100).toFixed(1)}%
          </div>
          <div className="text-gray-500">Eficiência</div>
        </div>
      </div>

      {/* Energy Consumption */}
      <div className="mt-3 p-2 bg-blue-50 rounded">
        <div className="text-center">
          <div className="text-lg font-bold text-blue-600">
            {electrical.energyConsumed.toFixed(2)} Wh
          </div>
          <div className="text-xs text-gray-600">Energia Consumida</div>
        </div>
      </div>

      {/* Status Indicator */}
      <div className="mt-3 text-center">
        <motion.div
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            status === 'error' ? 'bg-red-100 text-red-800' :
            status === 'extruding' ? 'bg-blue-100 text-blue-800' :
            status === 'heating' ? 'bg-orange-100 text-orange-800' :
            status === 'ready' ? 'bg-green-100 text-green-800' :
            'bg-gray-100 text-gray-800'
          }`}
          animate={{ 
            scale: status === 'heating' || status === 'extruding' ? [1, 1.05, 1] : 1 
          }}
          transition={{ 
            duration: 2, 
            repeat: status === 'heating' || status === 'extruding' ? Infinity : 0 
          }}
        >
          <div 
            className={`w-2 h-2 rounded-full mr-2 ${
              status === 'error' ? 'bg-red-500' :
              status === 'extruding' ? 'bg-blue-500' :
              status === 'heating' ? 'bg-orange-500' :
              status === 'ready' ? 'bg-green-500' :
              'bg-gray-400'
            }`}
          />
          {status === 'error' ? 'ERRO' :
           status === 'extruding' ? 'EXTRUDINDO' :
           status === 'heating' ? 'AQUECENDO' :
           status === 'ready' ? 'PRONTO' :
           'PARADO'}
        </motion.div>
      </div>
    </div>
  );
};
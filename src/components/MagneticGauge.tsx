'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Magnet, RadioIcon, Waves, TrendingUp } from 'lucide-react';
import { MagneticStatus } from '@/types/materials';

interface MagneticGaugeProps {
  nozzleId: string;
  magnetic: MagneticStatus;
  materialName?: string;
  status: 'idle' | 'heating' | 'ready' | 'extruding' | 'cooling' | 'error';
}

export const MagneticGauge: React.FC<MagneticGaugeProps> = ({
  nozzleId,
  magnetic,
  materialName,
  status
}) => {
  // Normalizar valores para exibição
  const fieldStrengthKA = magnetic.fieldStrength / 1000; // kA/m
  const fluxDensityMT = magnetic.fluxDensity * 1000; // mT
  const efficiencyPercentage = magnetic.couplingEfficiency * 100;
  
  const getFieldColor = () => {
    if (magnetic.fieldStrength > 50000) return '#ef4444'; // red-500
    if (magnetic.fieldStrength > 30000) return '#f97316'; // orange-500
    if (magnetic.fieldStrength > 15000) return '#eab308'; // yellow-500
    return '#10b981'; // green-500
  };

  const getEfficiencyColor = () => {
    if (efficiencyPercentage > 80) return '#10b981'; // green-500
    if (efficiencyPercentage > 60) return '#eab308'; // yellow-500
    if (efficiencyPercentage > 40) return '#f97316'; // orange-500
    return '#ef4444'; // red-500
  };

  const formatFluxDensity = (tesla: number) => {
    if (tesla >= 1) return `${tesla.toFixed(2)}T`;
    return `${(tesla * 1000).toFixed(1)}mT`;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800 flex items-center">
          <Magnet className="w-5 h-5 mr-2 text-purple-500" />
          {nozzleId}
        </h3>
        <div className="flex items-center text-sm text-gray-500">
          <RadioIcon className="w-4 h-4 mr-1" />
          Magnético
        </div>
      </div>

      {/* Campo Magnético Visual */}
      <div className="relative mb-4">
        <div className="w-full h-20 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg flex items-center justify-center relative overflow-hidden">
          {/* Linhas de campo magnético animadas */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-0.5 bg-purple-400 opacity-60"
              style={{ top: `${10 + i * 12}%` }}
              animate={{
                x: status === 'heating' || status === 'extruding' ? [-20, 20, -20] : 0,
                opacity: status === 'heating' || status === 'extruding' ? [0.3, 0.8, 0.3] : 0.4
              }}
              transition={{
                duration: 2 + i * 0.1,
                repeat: status === 'heating' || status === 'extruding' ? Infinity : 0,
                ease: "easeInOut"
              }}
            />
          ))}
          
          {/* Núcleo central */}
          <motion.div
            className="w-4 h-4 bg-purple-600 rounded-full z-10"
            animate={{
              scale: status === 'heating' || status === 'extruding' ? [1, 1.2, 1] : 1,
              rotate: status === 'heating' || status === 'extruding' ? [0, 360] : 0
            }}
            transition={{
              scale: { duration: 2, repeat: Infinity },
              rotate: { duration: 3, repeat: Infinity, ease: "linear" }
            }}
          />
        </div>
      </div>

      {/* Métricas Principais */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Campo Magnético */}
        <div className="text-center">
          <div 
            className="text-2xl font-bold"
            style={{ color: getFieldColor() }}
          >
            {fieldStrengthKA.toFixed(1)}
          </div>
          <div className="text-xs text-gray-500">kA/m</div>
          <div className="text-xs text-gray-400">Campo H</div>
        </div>

        {/* Densidade de Fluxo */}
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">
            {formatFluxDensity(magnetic.fluxDensity)}
          </div>
          <div className="text-xs text-gray-500">Densidade</div>
          <div className="text-xs text-gray-400">Fluxo B</div>
        </div>
      </div>

      {/* Eficiência de Acoplamento */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span className="flex items-center">
            <TrendingUp className="w-4 h-4 mr-1" />
            Eficiência de Acoplamento
          </span>
          <span>{efficiencyPercentage.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <motion.div
            className="h-3 rounded-full"
            style={{ backgroundColor: getEfficiencyColor() }}
            initial={{ width: '0%' }}
            animate={{ width: `${efficiencyPercentage}%` }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </div>
        <div className="text-xs text-gray-500 mt-1">
          {efficiencyPercentage > 80 ? 'Excelente' :
           efficiencyPercentage > 60 ? 'Bom' :
           efficiencyPercentage > 40 ? 'Regular' : 'Baixo'} acoplamento
        </div>
      </div>

      {/* Corrente do Indutor */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span className="flex items-center">
            <Waves className="w-4 h-4 mr-1" />
            Corrente do Indutor
          </span>
          <span>{magnetic.inductorCurrent.toFixed(1)}A</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="h-2 rounded-full bg-indigo-500"
            initial={{ width: '0%' }}
            animate={{ width: `${Math.min((magnetic.inductorCurrent / 100) * 100, 100)}%` }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Perdas por Correntes Parasitas */}
      <div className="p-3 bg-red-50 rounded-lg mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-red-700 font-medium">Perdas Eddy</span>
          <span className="text-lg font-bold text-red-600">
            {magnetic.eddyCurrentLoss.toFixed(1)}W
          </span>
        </div>
        <div className="text-xs text-red-500 mt-1">
          Correntes parasitas
        </div>
      </div>

      {/* Material Info */}
      {materialName && (
        <div className="p-2 bg-purple-50 rounded-lg mb-3">
          <div className="text-center">
            <div className="text-sm font-semibold text-purple-700">
              {materialName}
            </div>
            <div className="text-xs text-purple-500">
              {magnetic.couplingEfficiency > 0.8 ? 'Ferromagnético' :
               magnetic.couplingEfficiency > 0.5 ? 'Paramagnético' : 'Diamagnético'}
            </div>
          </div>
        </div>
      )}

      {/* Indicadores de Status */}
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="text-center p-2 bg-gray-50 rounded">
          <div className={`font-semibold ${
            magnetic.fieldStrength > 40000 ? 'text-red-600' :
            magnetic.fieldStrength > 20000 ? 'text-orange-600' :
            'text-green-600'
          }`}>
            {magnetic.fieldStrength > 40000 ? 'ALTO' :
             magnetic.fieldStrength > 20000 ? 'MÉDIO' : 'BAIXO'}
          </div>
          <div className="text-gray-500">Campo</div>
        </div>

        <div className="text-center p-2 bg-gray-50 rounded">
          <div className={`font-semibold ${
            magnetic.fluxDensity > 1 ? 'text-red-600' :
            magnetic.fluxDensity > 0.5 ? 'text-orange-600' :
            'text-blue-600'
          }`}>
            {magnetic.fluxDensity > 1 ? 'MAX' :
             magnetic.fluxDensity > 0.5 ? 'MÉD' : 'NOR'}
          </div>
          <div className="text-gray-500">Fluxo</div>
        </div>

        <div className="text-center p-2 bg-gray-50 rounded">
          <div className={`font-semibold ${
            magnetic.eddyCurrentLoss > 100 ? 'text-red-600' :
            magnetic.eddyCurrentLoss > 50 ? 'text-orange-600' :
            'text-green-600'
          }`}>
            {magnetic.eddyCurrentLoss > 100 ? 'ALTA' :
             magnetic.eddyCurrentLoss > 50 ? 'MÉD' : 'BAIXA'}
          </div>
          <div className="text-gray-500">Perda</div>
        </div>
      </div>

      {/* Status da Indução */}
      <div className="mt-3 text-center">
        <motion.div
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
            status === 'error' ? 'bg-red-100 text-red-800' :
            status === 'extruding' ? 'bg-purple-100 text-purple-800' :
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
              status === 'extruding' ? 'bg-purple-500' :
              status === 'heating' ? 'bg-orange-500' :
              status === 'ready' ? 'bg-green-500' :
              'bg-gray-400'
            }`}
          />
          INDUÇÃO {status === 'error' ? 'ERRO' :
                   status === 'extruding' ? 'ATIVA' :
                   status === 'heating' ? 'AQUECENDO' :
                   status === 'ready' ? 'PRONTA' :
                   'PARADA'}
        </motion.div>
      </div>
    </div>
  );
};
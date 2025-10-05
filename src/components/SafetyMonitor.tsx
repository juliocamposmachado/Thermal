'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  AlertTriangle, 
  Thermometer, 
  Zap, 
  Wind, 
  CheckCircle, 
  XCircle,
  Clock
} from 'lucide-react';
import { SafetyStatus, SystemAlert } from '@/types/materials';

interface SafetyMonitorProps {
  nozzleId: string;
  safety: SafetyStatus;
  alerts: SystemAlert[];
  overallStatus: 'safe' | 'warning' | 'critical';
  coilTemperature: number;
  maxCoilTemperature: number;
}

export const SafetyMonitor: React.FC<SafetyMonitorProps> = ({
  nozzleId,
  safety,
  alerts,
  overallStatus,
  coilTemperature,
  maxCoilTemperature
}) => {
  const getStatusColor = () => {
    switch (overallStatus) {
      case 'critical': return '#ef4444'; // red-500
      case 'warning': return '#f97316'; // orange-500
      default: return '#10b981'; // green-500
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'critical':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'high':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'medium':
        return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      default:
        return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
  };

  const getStabilityIcon = (stability: string) => {
    switch (stability) {
      case 'unstable':
        return <XCircle className="w-4 h-4 text-red-500" />;
      case 'fluctuating':
        return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
  };

  const coilTempPercentage = (coilTemperature / maxCoilTemperature) * 100;
  const recentAlerts = alerts.filter(alert => 
    new Date().getTime() - alert.timestamp.getTime() < 300000 // 5 minutos
  );

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
      {/* Header com status geral */}
      <div 
        className="px-4 py-3 text-white"
        style={{ backgroundColor: getStatusColor() }}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            {nozzleId} - Segurança
          </h3>
          <motion.div
            className="flex items-center"
            animate={{ 
              scale: overallStatus === 'critical' ? [1, 1.2, 1] : 1 
            }}
            transition={{ 
              duration: 1, 
              repeat: overallStatus === 'critical' ? Infinity : 0 
            }}
          >
            {overallStatus === 'safe' ? 
              <CheckCircle className="w-6 h-6" /> :
              <AlertTriangle className="w-6 h-6" />
            }
            <span className="ml-2 font-medium">
              {overallStatus === 'safe' ? 'SEGURO' :
               overallStatus === 'warning' ? 'ATENÇÃO' :
               'CRÍTICO'}
            </span>
          </motion.div>
        </div>
      </div>

      <div className="p-4">
        {/* Monitoramento de Riscos */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Risco de Superaquecimento */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 flex items-center">
                <Thermometer className="w-4 h-4 mr-1" />
                Superaquecimento
              </span>
              {getRiskIcon(safety.overheatingRisk)}
            </div>
            <div className={`text-lg font-bold ${
              safety.overheatingRisk === 'critical' ? 'text-red-600' :
              safety.overheatingRisk === 'high' ? 'text-red-500' :
              safety.overheatingRisk === 'medium' ? 'text-orange-500' :
              'text-green-600'
            }`}>
              {safety.overheatingRisk === 'critical' ? 'CRÍTICO' :
               safety.overheatingRisk === 'high' ? 'ALTO' :
               safety.overheatingRisk === 'medium' ? 'MÉDIO' :
               'BAIXO'}
            </div>
          </div>

          {/* Estabilidade de Voltagem */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 flex items-center">
                <Zap className="w-4 h-4 mr-1" />
                Voltagem
              </span>
              {getStabilityIcon(safety.voltageStability)}
            </div>
            <div className={`text-lg font-bold ${
              safety.voltageStability === 'unstable' ? 'text-red-600' :
              safety.voltageStability === 'fluctuating' ? 'text-orange-500' :
              'text-green-600'
            }`}>
              {safety.voltageStability === 'unstable' ? 'INSTÁVEL' :
               safety.voltageStability === 'fluctuating' ? 'FLUTUANDO' :
               'ESTÁVEL'}
            </div>
          </div>
        </div>

        {/* Temperatura da Bobina */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span className="flex items-center">
              <Thermometer className="w-4 h-4 mr-1" />
              Temperatura da Bobina
            </span>
            <span>{coilTemperature.toFixed(1)}°C / {maxCoilTemperature}°C</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <motion.div
              className={`h-3 rounded-full ${
                coilTempPercentage > 90 ? 'bg-red-500' :
                coilTempPercentage > 75 ? 'bg-orange-500' :
                coilTempPercentage > 50 ? 'bg-yellow-500' :
                'bg-green-500'
              }`}
              initial={{ width: '0%' }}
              animate={{ width: `${Math.min(coilTempPercentage, 100)}%` }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {coilTempPercentage > 90 ? 'Temperatura crítica da bobina!' :
             coilTempPercentage > 75 ? 'Bobina aquecendo além do normal' :
             'Temperatura normal da bobina'}
          </div>
        </div>

        {/* Indicadores de Segurança */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Sobrecarga de Corrente */}
          <div className={`p-2 rounded-lg flex items-center ${
            safety.currentOverload ? 'bg-red-100' : 'bg-green-100'
          }`}>
            <div className={`w-3 h-3 rounded-full mr-2 ${
              safety.currentOverload ? 'bg-red-500' : 'bg-green-500'
            }`} />
            <span className={`text-sm font-medium ${
              safety.currentOverload ? 'text-red-700' : 'text-green-700'
            }`}>
              {safety.currentOverload ? 'Sobrecarga!' : 'Corrente OK'}
            </span>
          </div>

          {/* Sistema de Resfriamento */}
          <div className={`p-2 rounded-lg flex items-center ${
            safety.coolingSystemStatus !== 'normal' ? 'bg-orange-100' : 'bg-green-100'
          }`}>
            <Wind className={`w-4 h-4 mr-2 ${
              safety.coolingSystemStatus !== 'normal' ? 'text-orange-500' : 'text-green-500'
            }`} />
            <span className={`text-sm font-medium ${
              safety.coolingSystemStatus !== 'normal' ? 'text-orange-700' : 'text-green-700'
            }`}>
              {safety.coolingSystemStatus === 'failure' ? 'Falha!' :
               safety.coolingSystemStatus === 'warning' ? 'Alerta' :
               'Resfr. OK'}
            </span>
          </div>
        </div>

        {/* Parada de Emergência */}
        {safety.emergencyStop && (
          <motion.div
            className="p-4 bg-red-100 border border-red-300 rounded-lg mb-4"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <div className="flex items-center">
              <XCircle className="w-6 h-6 text-red-600 mr-3" />
              <div>
                <div className="text-red-800 font-bold">PARADA DE EMERGÊNCIA ATIVADA</div>
                <div className="text-red-600 text-sm">Sistema bloqueado por segurança</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Alertas Recentes */}
        {recentAlerts.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              Alertas Recentes ({recentAlerts.length})
            </h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {recentAlerts.slice(0, 3).map((alert) => (
                <div
                  key={alert.id}
                  className={`p-2 rounded text-xs ${
                    alert.type === 'critical' ? 'bg-red-100 text-red-800' :
                    alert.type === 'error' ? 'bg-red-50 text-red-700' :
                    'bg-orange-50 text-orange-700'
                  }`}
                >
                  <div className="font-medium">{alert.category.toUpperCase()}</div>
                  <div>{alert.message}</div>
                  <div className="text-xs opacity-75 mt-1">
                    {alert.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Última Verificação de Segurança */}
        <div className="text-center p-2 bg-gray-50 rounded-lg">
          <div className="text-xs text-gray-500 mb-1">Última Verificação</div>
          <div className="text-sm font-medium text-gray-700">
            {safety.lastSafetyCheck.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
};
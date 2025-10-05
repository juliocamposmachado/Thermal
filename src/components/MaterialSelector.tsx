'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, X, Palette, Thermometer, Gauge, Clock } from 'lucide-react';
import { MATERIALS, PRINT_MODELS } from '@/data/materials';
import { MaterialProperties } from '@/types/materials';

interface MaterialSelectorProps {
  selectedMaterials: string[];
  onMaterialsChange: (materials: string[]) => void;
  onCreateCustomModel: (name: string, materials: string[], description: string) => void;
}

export const MaterialSelector: React.FC<MaterialSelectorProps> = ({
  selectedMaterials,
  onMaterialsChange,
  onCreateCustomModel
}) => {
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [customModelName, setCustomModelName] = useState('');
  const [customModelDesc, setCustomModelDesc] = useState('');

  const toggleMaterial = (materialId: string) => {
    if (selectedMaterials.includes(materialId)) {
      onMaterialsChange(selectedMaterials.filter(id => id !== materialId));
    } else {
      onMaterialsChange([...selectedMaterials, materialId]);
    }
  };

  const handleCreateCustomModel = () => {
    if (customModelName && selectedMaterials.length > 0) {
      onCreateCustomModel(customModelName, selectedMaterials, customModelDesc);
      setCustomModelName('');
      setCustomModelDesc('');
      setShowCustomizer(false);
    }
  };

  const MaterialCard: React.FC<{ material: MaterialProperties; isSelected: boolean }> = ({
    material,
    isSelected
  }) => (
    <motion.div
      className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${ 
        isSelected 
          ? 'border-blue-500 bg-blue-50 shadow-md' 
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
      }`}
      onClick={() => toggleMaterial(material.id)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Material Color Indicator */}
      <div 
        className="absolute top-2 right-2 w-6 h-6 rounded-full border-2 border-white shadow-sm"
        style={{ backgroundColor: material.color }}
      />

      {/* Material Info */}
      <div className="pr-8">
        <h3 className="text-lg font-bold text-gray-900 mb-2">{material.name}</h3>
        
        <div className="space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <Thermometer className="w-4 h-4 mr-2 text-red-500" />
            <span>{material.meltingTemperature}°C</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Gauge className="w-4 h-4 mr-2 text-blue-500" />
            <span>Fluxo {material.flowRate === 'slow' ? 'lento' : material.flowRate === 'medium' ? 'médio' : 'rápido'}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-2 text-green-500" />
            <span>{material.heatingTime}s aquecimento</span>
          </div>
          
          <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {material.nozzle}
          </div>
        </div>
      </div>

      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 border-2 border-blue-500 rounded-lg bg-blue-500/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.div>
  );

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <Palette className="w-6 h-6 mr-2 text-purple-500" />
          Seleção de Materiais
        </h2>
        <button
          onClick={() => setShowCustomizer(true)}
          className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Modelo Personalizado
        </button>
      </div>

      {/* Selected Materials Summary */}
      {selectedMaterials.length > 0 && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            Materiais Selecionados ({selectedMaterials.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {selectedMaterials.map(materialId => {
              const material = MATERIALS[materialId];
              return material ? (
                <span
                  key={materialId}
                  className="inline-flex items-center px-3 py-1 text-sm bg-white border border-gray-200 rounded-full"
                >
                  <div 
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: material.color }}
                  />
                  {material.name}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMaterial(materialId);
                    }}
                    className="ml-2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ) : null;
            })}
          </div>
        </div>
      )}

      {/* Materials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {Object.values(MATERIALS).map(material => (
          <MaterialCard
            key={material.id}
            material={material}
            isSelected={selectedMaterials.includes(material.id)}
          />
        ))}
      </div>

      {/* Custom Model Creator Modal */}
      {showCustomizer && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-lg p-8 max-w-md w-full mx-4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Criar Modelo Personalizado</h3>
              <button
                onClick={() => setShowCustomizer(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Modelo
                </label>
                <input
                  type="text"
                  value={customModelName}
                  onChange={(e) => setCustomModelName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Ex: Meu Projeto Especial"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição (opcional)
                </label>
                <textarea
                  value={customModelDesc}
                  onChange={(e) => setCustomModelDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  rows={3}
                  placeholder="Descreva seu projeto..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Materiais Selecionados ({selectedMaterials.length})
                </label>
                <div className="flex flex-wrap gap-2">
                  {selectedMaterials.map(materialId => {
                    const material = MATERIALS[materialId];
                    return material ? (
                      <span
                        key={materialId}
                        className="inline-flex items-center px-2 py-1 text-xs bg-gray-100 rounded"
                      >
                        <div 
                          className="w-2 h-2 rounded-full mr-1"
                          style={{ backgroundColor: material.color }}
                        />
                        {material.name}
                      </span>
                    ) : null;
                  })}
                </div>
                {selectedMaterials.length === 0 && (
                  <p className="text-sm text-gray-500">Selecione materiais acima</p>
                )}
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowCustomizer(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateCustomModel}
                disabled={!customModelName || selectedMaterials.length === 0}
                className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Criar Modelo
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};
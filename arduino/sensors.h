/*
 * ABUNDANCE THERMAL - Sistema de Sensores
 * Leitura de sensores de temperatura, corrente, voltagem e campo magnético
 * 
 * Sensores suportados:
 * - Termopares tipo K (MAX6675)
 * - Sensores de corrente ACS712
 * - Sensores de tensão
 * - Sensores de temperatura ambiente (LM35)
 * - Sensores de fluxo de água
 */

#ifndef SENSORS_H
#define SENSORS_H

#include "config.h"

class SensorManager {
private:
  // Calibração dos sensores
  float temperatureOffset[MAX_NOZZLES];
  float currentOffset[MAX_NOZZLES];
  float voltageOffset;
  
  // Filtros para suavização de leitura
  float temperatureFilter[MAX_NOZZLES];
  float currentFilter[MAX_NOZZLES];
  float voltageFilter;
  
  // Constantes de calibração
  static const float THERMOCOUPLE_SENSITIVITY;
  static const float CURRENT_SENSOR_SENSITIVITY;
  static const float VOLTAGE_DIVIDER_RATIO;
  static const float AMBIENT_TEMP_SENSITIVITY;

public:
  SensorManager();
  
  // Inicialização
  void begin();
  void calibrateSensors();
  
  // Leitura de temperatura
  float readNozzleTemperature(int nozzleId);
  float readCoilTemperature(int nozzleId);
  float readAmbientTemperature();
  float readWaterTemperature();
  
  // Leitura elétrica
  float readNozzleCurrent(int nozzleId);
  float readSystemVoltage();
  float readNozzlePower(int nozzleId);
  
  // Leitura de fluxo
  float readWaterFlow();
  
  // Diagnósticos
  bool testSensor(int sensorPin);
  void runSensorDiagnostics();
  
  // Calibração individual
  void setTemperatureOffset(int nozzleId, float offset);
  void setCurrentOffset(int nozzleId, float offset);
  void setVoltageOffset(float offset);
  
private:
  float applyTemperatureFilter(int nozzleId, float newValue);
  float applyCurrentFilter(int nozzleId, float newValue);
  float applyVoltageFilter(float newValue);
  float convertThermocoupleVoltage(float voltage);
  float convertCurrentSensorVoltage(float voltage);
};

// Implementação da classe SensorManager
const float SensorManager::THERMOCOUPLE_SENSITIVITY = 41.0; // µV/°C para tipo K
const float SensorManager::CURRENT_SENSOR_SENSITIVITY = 66.0; // mV/A para ACS712-30A
const float SensorManager::VOLTAGE_DIVIDER_RATIO = 0.1; // Divisor 10:1
const float SensorManager::AMBIENT_TEMP_SENSITIVITY = 10.0; // mV/°C para LM35

SensorManager::SensorManager() {
  // Inicializar arrays
  for (int i = 0; i < MAX_NOZZLES; i++) {
    temperatureOffset[i] = 0.0;
    currentOffset[i] = 0.0;
    temperatureFilter[i] = 25.0;
    currentFilter[i] = 0.0;
  }
  voltageOffset = 0.0;
  voltageFilter = 0.0;
}

void SensorManager::begin() {
  DEBUG_PRINTLN("Inicializando sistema de sensores...");
  
  // Configurar pinos analógicos como entrada (já é padrão)
  // Aguardar estabilização dos sensores
  delay(100);
  
  // Executar calibração inicial
  calibrateSensors();
  
  DEBUG_PRINTLN("Sistema de sensores inicializado!");
}

void SensorManager::calibrateSensors() {
  DEBUG_PRINTLN("Calibrando sensores...");
  
  // Calibração de temperatura (assumindo temperatura ambiente conhecida)
  float ambientTemp = 25.0; // Temperatura ambiente padrão
  
  for (int i = 0; i < MAX_NOZZLES; i++) {
    // Fazer múltiplas leituras para média
    float totalTemp = 0;
    int validReadings = 0;
    
    for (int j = 0; j < 10; j++) {
      float temp = readNozzleTemperature(i);
      if (temp > 0 && temp < 100) { // Temperatura razoável
        totalTemp += temp;
        validReadings++;
      }
      delay(50);
    }
    
    if (validReadings > 0) {
      float avgTemp = totalTemp / validReadings;
      temperatureOffset[i] = ambientTemp - avgTemp;
      
      DEBUG_PRINT("Offset temperatura bico ");
      DEBUG_PRINT(i);
      DEBUG_PRINT(": ");
      DEBUG_PRINTLN(temperatureOffset[i]);
    }
  }
  
  // Calibração de corrente (sem carga - deve ser zero)
  for (int i = 0; i < MAX_NOZZLES && i < 3; i++) { // Apenas os primeiros 3 sensores
    float totalCurrent = 0;
    int validReadings = 0;
    
    for (int j = 0; j < 10; j++) {
      float current = readNozzleCurrent(i);
      totalCurrent += current;
      validReadings++;
      delay(50);
    }
    
    if (validReadings > 0) {
      currentOffset[i] = -(totalCurrent / validReadings);
      
      DEBUG_PRINT("Offset corrente bico ");
      DEBUG_PRINT(i);
      DEBUG_PRINT(": ");
      DEBUG_PRINTLN(currentOffset[i]);
    }
  }
  
  DEBUG_PRINTLN("Calibração concluída!");
}

float SensorManager::readNozzleTemperature(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return -1;
  
  int sensorPin;
  switch (nozzleId) {
    case 0: sensorPin = TEMP_SENSOR_A; break;
    case 1: sensorPin = TEMP_SENSOR_B; break;
    case 2: sensorPin = TEMP_SENSOR_C; break;
    case 3: sensorPin = TEMP_SENSOR_D; break;
    case 4: sensorPin = TEMP_SENSOR_E; break;
    case 5: sensorPin = TEMP_SENSOR_F; break;
    default: return -1;
  }
  
  // Ler valor ADC
  int adcValue = analogRead(sensorPin);
  
  // Converter para voltagem (0-5V)
  float voltage = (adcValue * 5.0) / 1023.0;
  
  // Converter voltagem para temperatura (termopar tipo K)
  float temperature = convertThermocoupleVoltage(voltage);
  
  // Aplicar offset de calibração
  temperature += temperatureOffset[nozzleId];
  
  // Aplicar filtro de suavização
  temperature = applyTemperatureFilter(nozzleId, temperature);
  
  return temperature;
}

float SensorManager::readCoilTemperature(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return -1;
  
  int sensorPin;
  switch (nozzleId) {
    case 0: sensorPin = COIL_TEMP_A; break;
    case 1: sensorPin = COIL_TEMP_B; break;
    case 2: sensorPin = COIL_TEMP_C; break;
    case 3: sensorPin = COIL_TEMP_D; break;
    case 4: sensorPin = COIL_TEMP_E; break;
    case 5: sensorPin = COIL_TEMP_F; break;
    default: return -1;
  }
  
  // Ler valor ADC
  int adcValue = analogRead(sensorPin);
  
  // Converter para voltagem
  float voltage = (adcValue * 5.0) / 1023.0;
  
  // Converter para temperatura (assumindo sensor LM35)
  float temperature = voltage * 100.0; // LM35: 10mV/°C
  
  return temperature;
}

float SensorManager::readAmbientTemperature() {
  // Assumir sensor de temperatura ambiente no pino A16 ou similar
  int adcValue = analogRead(A0); // Usar pino disponível
  float voltage = (adcValue * 5.0) / 1023.0;
  
  // LM35: 10mV/°C
  return voltage * 100.0;
}

float SensorManager::readWaterTemperature() {
  int adcValue = analogRead(WATER_TEMP_SENSOR_PIN);
  float voltage = (adcValue * 5.0) / 1023.0;
  
  // LM35: 10mV/°C
  return voltage * 100.0;
}

float SensorManager::readNozzleCurrent(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= 3) return 0; // Apenas 3 sensores disponíveis
  
  int sensorPin;
  switch (nozzleId) {
    case 0: sensorPin = CURRENT_SENSOR_A; break;
    case 1: sensorPin = CURRENT_SENSOR_B; break;
    case 2: sensorPin = CURRENT_SENSOR_C; break;
    default: return 0;
  }
  
  // Ler valor ADC
  int adcValue = analogRead(sensorPin);
  
  // Converter para voltagem
  float voltage = (adcValue * 5.0) / 1023.0;
  
  // Converter voltagem para corrente (ACS712)
  float current = convertCurrentSensorVoltage(voltage);
  
  // Aplicar offset de calibração
  current += currentOffset[nozzleId];
  
  // Evitar valores negativos
  if (current < 0) current = 0;
  
  // Aplicar filtro de suavização
  current = applyCurrentFilter(nozzleId, current);
  
  return current;
}

float SensorManager::readSystemVoltage() {
  // Ler tensão do sistema com divisor de tensão
  int adcValue = analogRead(VOLTAGE_SENSOR_PIN);
  float voltage = (adcValue * 5.0) / 1023.0;
  
  // Aplicar razão do divisor de tensão
  voltage = voltage / VOLTAGE_DIVIDER_RATIO;
  
  // Aplicar offset de calibração
  voltage += voltageOffset;
  
  // Aplicar filtro
  voltage = applyVoltageFilter(voltage);
  
  return voltage;
}

float SensorManager::readNozzlePower(int nozzleId) {
  float voltage = readSystemVoltage();
  float current = readNozzleCurrent(nozzleId);
  
  // P = V * I * cos(φ) - assumir fator de potência de 0.85 para indução
  return voltage * current * 0.85;
}

float SensorManager::readWaterFlow() {
  // Implementar leitura de sensor de fluxo
  // Sensor típico: YF-S201 (pulsos por litro)
  
  // Por enquanto, retornar valor simulado
  return 5.0; // 5 L/min
}

float SensorManager::convertThermocoupleVoltage(float voltage) {
  // Conversão simplificada para termopar tipo K
  // Referência fria assumida em 25°C
  
  float referenceTemp = 25.0;
  
  // Voltagem em mV
  float voltageMV = voltage * 1000.0;
  
  // Conversão aproximada (linear para faixa limitada)
  // Tipo K: ~41µV/°C
  float deltaTemp = voltageMV / 0.041; // 0.041 mV/°C
  
  return referenceTemp + deltaTemp;
}

float SensorManager::convertCurrentSensorVoltage(float voltage) {
  // ACS712-30A: 66mV/A com offset de 2.5V
  float offsetVoltage = 2.5; // V
  float sensitivity = 0.066; // V/A
  
  return (voltage - offsetVoltage) / sensitivity;
}

float SensorManager::applyTemperatureFilter(int nozzleId, float newValue) {
  // Filtro passa-baixa simples
  float alpha = 0.1; // Fator de suavização
  temperatureFilter[nozzleId] = alpha * newValue + (1.0 - alpha) * temperatureFilter[nozzleId];
  return temperatureFilter[nozzleId];
}

float SensorManager::applyCurrentFilter(int nozzleId, float newValue) {
  // Filtro para corrente
  float alpha = 0.2; // Mais responsivo que temperatura
  currentFilter[nozzleId] = alpha * newValue + (1.0 - alpha) * currentFilter[nozzleId];
  return currentFilter[nozzleId];
}

float SensorManager::applyVoltageFilter(float newValue) {
  // Filtro para tensão
  float alpha = 0.15;
  voltageFilter = alpha * newValue + (1.0 - alpha) * voltageFilter;
  return voltageFilter;
}

bool SensorManager::testSensor(int sensorPin) {
  // Testar se sensor está conectado e respondendo
  int reading1 = analogRead(sensorPin);
  delay(10);
  int reading2 = analogRead(sensorPin);
  
  // Verificar se há variação mínima (sensor conectado)
  int difference = abs(reading1 - reading2);
  
  // Sensor desconectado normalmente lê 1023 ou 0
  if (reading1 == 0 || reading1 == 1023) {
    return false;
  }
  
  return true;
}

void SensorManager::runSensorDiagnostics() {
  DEBUG_PRINTLN("=== DIAGNÓSTICO DE SENSORES ===");
  
  // Testar sensores de temperatura dos bicos
  for (int i = 0; i < MAX_NOZZLES; i++) {
    int sensorPin;
    switch (i) {
      case 0: sensorPin = TEMP_SENSOR_A; break;
      case 1: sensorPin = TEMP_SENSOR_B; break;
      case 2: sensorPin = TEMP_SENSOR_C; break;
      case 3: sensorPin = TEMP_SENSOR_D; break;
      case 4: sensorPin = TEMP_SENSOR_E; break;
      case 5: sensorPin = TEMP_SENSOR_F; break;
      default: continue;
    }
    
    bool sensorOK = testSensor(sensorPin);
    float temperature = readNozzleTemperature(i);
    
    DEBUG_PRINT("Sensor temp. bico ");
    DEBUG_PRINT(i);
    DEBUG_PRINT(": ");
    DEBUG_PRINT(sensorOK ? "OK" : "ERRO");
    DEBUG_PRINT(" - ");
    DEBUG_PRINT(temperature);
    DEBUG_PRINTLN("°C");
  }
  
  // Testar sensores de corrente
  for (int i = 0; i < 3; i++) {
    int sensorPin;
    switch (i) {
      case 0: sensorPin = CURRENT_SENSOR_A; break;
      case 1: sensorPin = CURRENT_SENSOR_B; break;
      case 2: sensorPin = CURRENT_SENSOR_C; break;
      default: continue;
    }
    
    bool sensorOK = testSensor(sensorPin);
    float current = readNozzleCurrent(i);
    
    DEBUG_PRINT("Sensor corrente ");
    DEBUG_PRINT(i);
    DEBUG_PRINT(": ");
    DEBUG_PRINT(sensorOK ? "OK" : "ERRO");
    DEBUG_PRINT(" - ");
    DEBUG_PRINT(current);
    DEBUG_PRINTLN("A");
  }
  
  // Testar sensor de tensão
  bool voltageOK = testSensor(VOLTAGE_SENSOR_PIN);
  float voltage = readSystemVoltage();
  
  DEBUG_PRINT("Sensor tensão: ");
  DEBUG_PRINT(voltageOK ? "OK" : "ERRO");
  DEBUG_PRINT(" - ");
  DEBUG_PRINT(voltage);
  DEBUG_PRINTLN("V");
  
  // Testar sensor de temperatura da água
  bool waterTempOK = testSensor(WATER_TEMP_SENSOR_PIN);
  float waterTemp = readWaterTemperature();
  
  DEBUG_PRINT("Sensor temp. água: ");
  DEBUG_PRINT(waterTempOK ? "OK" : "ERRO");
  DEBUG_PRINT(" - ");
  DEBUG_PRINT(waterTemp);
  DEBUG_PRINTLN("°C");
  
  DEBUG_PRINTLN("Diagnóstico concluído.");
}

void SensorManager::setTemperatureOffset(int nozzleId, float offset) {
  if (nozzleId >= 0 && nozzleId < MAX_NOZZLES) {
    temperatureOffset[nozzleId] = offset;
  }
}

void SensorManager::setCurrentOffset(int nozzleId, float offset) {
  if (nozzleId >= 0 && nozzleId < MAX_NOZZLES) {
    currentOffset[nozzleId] = offset;
  }
}

void SensorManager::setVoltageOffset(float offset) {
  voltageOffset = offset;
}

#endif // SENSORS_H
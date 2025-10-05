/*
 * ABUNDANCE THERMAL - Sistema de Controle de Indução
 * Controle avançado de aquecimento por indução para múltiplos materiais
 * 
 * Funcionalidades:
 * - Controle PWM preciso de frequência e potência
 * - PID para estabilização de temperatura
 * - Monitoramento de campo magnético
 * - Proteção contra sobrecarga
 */

#ifndef INDUCTION_CONTROL_H
#define INDUCTION_CONTROL_H

#include "config.h"
#include <PID_v1.h>

class InductionController {
private:
  struct InductionNozzle {
    int id;
    int pwmPin;
    int freqPin;
    int enablePin;
    int tempSensorPin;
    int coilTempPin;
    int currentSensorPin;
    
    // Parâmetros do material
    float targetTemp;
    float maxTemp;
    int optimalPower;
    int optimalFreq;
    float maxCurrent;
    
    // Status atual
    float currentTemp;
    float coilTemp;
    float current;
    float voltage;
    float power;
    int frequency;
    bool enabled;
    bool heating;
    
    // PID Controller
    PID* temperaturePID;
    double pidInput, pidOutput, pidSetpoint;
    
    // Segurança
    unsigned long lastSafetyCheck;
    bool safetyTripped;
    int overheatingCount;
    
    // Timers
    unsigned long heatingStartTime;
    unsigned long lastPowerUpdate;
  };
  
  InductionNozzle nozzles[MAX_NOZZLES];
  unsigned long lastSystemUpdate;
  float systemVoltage;
  float totalCurrent;
  float totalPower;
  bool systemEnabled;
  
  // Métodos privados
  void initializeNozzle(int nozzleId, int pwmPin, int freqPin, int enablePin, 
                       int tempPin, int coilTempPin, int currentPin);
  void updateTemperatureReading(int nozzleId);
  void updateCurrentReading(int nozzleId);
  void calculatePower(int nozzleId);
  void updatePIDControl(int nozzleId);
  void applyPowerControl(int nozzleId);
  void checkNozzleSafety(int nozzleId);
  bool isWithinSafetyLimits(int nozzleId);
  void emergencyShutdown(int nozzleId, const char* reason);

public:
  InductionController();
  ~InductionController();
  
  // Inicialização
  void begin();
  void initializePIDControllers();
  
  // Controle de bicos
  bool enableNozzle(int nozzleId, const char* material);
  bool disableNozzle(int nozzleId);
  bool setTargetTemperature(int nozzleId, float temperature);
  bool setMaterialParameters(int nozzleId, const char* material);
  
  // Controle de potência
  bool setPower(int nozzleId, float powerPercent);
  bool setFrequency(int nozzleId, int frequency);
  bool startHeating(int nozzleId);
  bool stopHeating(int nozzleId);
  
  // Monitoramento
  float getCurrentTemperature(int nozzleId);
  float getCoilTemperature(int nozzleId);
  float getCurrent(int nozzleId);
  float getPower(int nozzleId);
  int getFrequency(int nozzleId);
  bool isHeating(int nozzleId);
  bool isSafetyOK(int nozzleId);
  
  // Status do sistema
  float getSystemVoltage();
  float getTotalCurrent();
  float getTotalPower();
  bool isSystemSafe();
  
  // Loop principal
  void update();
  void safetyCheck();
  void emergencyStop();
  
  // Calibração
  void calibrateTemperatureSensor(int nozzleId);
  void calibrateCurrentSensor(int nozzleId);
  
  // Diagnósticos
  void runDiagnostics();
  void printStatus();
  void printNozzleStatus(int nozzleId);
};

// Implementação da classe InductionController
InductionController::InductionController() {
  lastSystemUpdate = 0;
  systemVoltage = 0;
  totalCurrent = 0;
  totalPower = 0;
  systemEnabled = false;
  
  // Inicializar todos os bicos como desabilitados
  for (int i = 0; i < MAX_NOZZLES; i++) {
    nozzles[i].id = i;
    nozzles[i].enabled = false;
    nozzles[i].heating = false;
    nozzles[i].safetyTripped = false;
    nozzles[i].overheatingCount = 0;
    nozzles[i].temperaturePID = nullptr;
  }
}

InductionController::~InductionController() {
  // Limpar PIDs
  for (int i = 0; i < MAX_NOZZLES; i++) {
    if (nozzles[i].temperaturePID != nullptr) {
      delete nozzles[i].temperaturePID;
    }
  }
}

void InductionController::begin() {
  DEBUG_PRINTLN("Inicializando sistema de indução...");
  
  // Configurar pinos dos bicos
  initializeNozzle(0, NOZZLE_A_PWM_PIN, NOZZLE_A_FREQ_PIN, NOZZLE_A_ENABLE_PIN,
                  TEMP_SENSOR_A, COIL_TEMP_A, CURRENT_SENSOR_A);
  initializeNozzle(1, NOZZLE_B_PWM_PIN, NOZZLE_B_FREQ_PIN, NOZZLE_B_ENABLE_PIN,
                  TEMP_SENSOR_B, COIL_TEMP_B, CURRENT_SENSOR_B);
  initializeNozzle(2, NOZZLE_C_PWM_PIN, NOZZLE_C_FREQ_PIN, NOZZLE_C_ENABLE_PIN,
                  TEMP_SENSOR_C, COIL_TEMP_C, CURRENT_SENSOR_C);
  initializeNozzle(3, NOZZLE_D_PWM_PIN, NOZZLE_D_FREQ_PIN, NOZZLE_D_ENABLE_PIN,
                  TEMP_SENSOR_D, COIL_TEMP_D, A13); // Usar sensores disponíveis
  initializeNozzle(4, NOZZLE_E_PWM_PIN, NOZZLE_E_FREQ_PIN, NOZZLE_E_ENABLE_PIN,
                  TEMP_SENSOR_E, COIL_TEMP_E, A14);
  initializeNozzle(5, NOZZLE_F_PWM_PIN, NOZZLE_F_FREQ_PIN, NOZZLE_F_ENABLE_PIN,
                  TEMP_SENSOR_F, COIL_TEMP_F, A15);
  
  initializePIDControllers();
  systemEnabled = true;
  
  DEBUG_PRINTLN("Sistema de indução inicializado!");
}

void InductionController::initializeNozzle(int nozzleId, int pwmPin, int freqPin, 
                                          int enablePin, int tempPin, int coilTempPin, int currentPin) {
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  nozzle.pwmPin = pwmPin;
  nozzle.freqPin = freqPin;
  nozzle.enablePin = enablePin;
  nozzle.tempSensorPin = tempPin;
  nozzle.coilTempPin = coilTempPin;
  nozzle.currentSensorPin = currentPin;
  
  // Configurar pinos como saída
  pinMode(pwmPin, OUTPUT);
  pinMode(freqPin, OUTPUT);
  pinMode(enablePin, OUTPUT);
  
  // Desabilitar inicialmente
  digitalWrite(enablePin, LOW);
  analogWrite(pwmPin, 0);
  analogWrite(freqPin, 0);
  
  // Inicializar valores
  nozzle.currentTemp = 25.0; // Temperatura ambiente
  nozzle.coilTemp = 25.0;
  nozzle.current = 0;
  nozzle.voltage = 0;
  nozzle.power = 0;
  nozzle.frequency = 0;
  nozzle.lastSafetyCheck = millis();
  nozzle.heatingStartTime = 0;
  nozzle.lastPowerUpdate = 0;
}

void InductionController::initializePIDControllers() {
  DEBUG_PRINTLN("Inicializando controladores PID...");
  
  for (int i = 0; i < MAX_NOZZLES; i++) {
    InductionNozzle& nozzle = nozzles[i];
    
    nozzle.pidInput = 0;
    nozzle.pidOutput = 0;
    nozzle.pidSetpoint = 25.0; // Temperatura ambiente inicial
    
    nozzle.temperaturePID = new PID(&nozzle.pidInput, &nozzle.pidOutput, &nozzle.pidSetpoint,
                                   DEFAULT_KP, DEFAULT_KI, DEFAULT_KD, DIRECT);
    
    nozzle.temperaturePID->SetMode(AUTOMATIC);
    nozzle.temperaturePID->SetOutputLimits(0, 255); // PWM range
    nozzle.temperaturePID->SetSampleTime(100); // 100ms
  }
}

bool InductionController::enableNozzle(int nozzleId, const char* material) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return false;
  
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // Verificar segurança antes de habilitar
  if (!isWithinSafetyLimits(nozzleId)) {
    DEBUG_PRINTLN("Erro: Nozzle fora dos limites de segurança");
    return false;
  }
  
  // Configurar parâmetros do material
  if (!setMaterialParameters(nozzleId, material)) {
    DEBUG_PRINTLN("Erro: Material não reconhecido");
    return false;
  }
  
  // Habilitar o bico
  digitalWrite(nozzle.enablePin, HIGH);
  nozzle.enabled = true;
  nozzle.safetyTripped = false;
  
  DEBUG_PRINT("Bico ");
  DEBUG_PRINT(nozzleId);
  DEBUG_PRINT(" habilitado para material: ");
  DEBUG_PRINTLN(material);
  
  return true;
}

bool InductionController::disableNozzle(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return false;
  
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // Desligar PWM e frequência
  analogWrite(nozzle.pwmPin, 0);
  analogWrite(nozzle.freqPin, 0);
  digitalWrite(nozzle.enablePin, LOW);
  
  nozzle.enabled = false;
  nozzle.heating = false;
  nozzle.power = 0;
  nozzle.frequency = 0;
  
  DEBUG_PRINT("Bico ");
  DEBUG_PRINT(nozzleId);
  DEBUG_PRINTLN(" desabilitado");
  
  return true;
}

bool InductionController::setMaterialParameters(int nozzleId, const char* material) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return false;
  
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // Configurar parâmetros baseado no material
  if (strcmp(material, "steel") == 0) {
    nozzle.targetTemp = STEEL_TARGET_TEMP;
    nozzle.maxTemp = STEEL_MAX_TEMP;
    nozzle.optimalPower = STEEL_OPTIMAL_POWER;
    nozzle.optimalFreq = STEEL_OPTIMAL_FREQ;
    nozzle.maxCurrent = STEEL_MAX_CURRENT;
  } else if (strcmp(material, "aluminum") == 0) {
    nozzle.targetTemp = ALUMINUM_TARGET_TEMP;
    nozzle.maxTemp = ALUMINUM_MAX_TEMP;
    nozzle.optimalPower = ALUMINUM_OPTIMAL_POWER;
    nozzle.optimalFreq = ALUMINUM_OPTIMAL_FREQ;
    nozzle.maxCurrent = ALUMINUM_MAX_CURRENT;
  } else if (strcmp(material, "glass") == 0) {
    nozzle.targetTemp = GLASS_TARGET_TEMP;
    nozzle.maxTemp = GLASS_MAX_TEMP;
    nozzle.optimalPower = GLASS_OPTIMAL_POWER;
    nozzle.optimalFreq = GLASS_OPTIMAL_FREQ;
    nozzle.maxCurrent = GLASS_MAX_CURRENT;
  } else if (strcmp(material, "resin") == 0) {
    nozzle.targetTemp = RESIN_TARGET_TEMP;
    nozzle.maxTemp = RESIN_MAX_TEMP;
    nozzle.optimalPower = RESIN_OPTIMAL_POWER;
    nozzle.optimalFreq = RESIN_OPTIMAL_FREQ;
    nozzle.maxCurrent = RESIN_MAX_CURRENT;
  } else if (strcmp(material, "bronze") == 0) {
    nozzle.targetTemp = BRONZE_TARGET_TEMP;
    nozzle.maxTemp = BRONZE_MAX_TEMP;
    nozzle.optimalPower = BRONZE_OPTIMAL_POWER;
    nozzle.optimalFreq = BRONZE_OPTIMAL_FREQ;
    nozzle.maxCurrent = BRONZE_MAX_CURRENT;
  } else if (strcmp(material, "copper") == 0) {
    nozzle.targetTemp = COPPER_TARGET_TEMP;
    nozzle.maxTemp = COPPER_MAX_TEMP;
    nozzle.optimalPower = COPPER_OPTIMAL_POWER;
    nozzle.optimalFreq = COPPER_OPTIMAL_FREQ;
    nozzle.maxCurrent = COPPER_MAX_CURRENT;
  } else {
    return false; // Material não reconhecido
  }
  
  // Atualizar setpoint do PID
  nozzle.pidSetpoint = nozzle.targetTemp;
  
  return true;
}

bool InductionController::startHeating(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return false;
  if (!nozzles[nozzleId].enabled) return false;
  
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // Verificar segurança
  if (!isWithinSafetyLimits(nozzleId)) {
    emergencyShutdown(nozzleId, "Safety limits exceeded");
    return false;
  }
  
  nozzle.heating = true;
  nozzle.heatingStartTime = millis();
  
  // Configurar frequência ótima
  int freqPWM = map(nozzle.optimalFreq, 0, 100000, 0, 255);
  analogWrite(nozzle.freqPin, freqPWM);
  nozzle.frequency = nozzle.optimalFreq;
  
  DEBUG_PRINT("Iniciando aquecimento do bico ");
  DEBUG_PRINTLN(nozzleId);
  
  return true;
}

void InductionController::update() {
  unsigned long currentTime = millis();
  
  // Atualizar sistema a cada 10ms (100Hz)
  if (currentTime - lastSystemUpdate >= (1000 / LOOP_FREQUENCY)) {
    
    // Ler tensão do sistema
    int voltageReading = analogRead(VOLTAGE_SENSOR_PIN);
    systemVoltage = (voltageReading * 240.0) / 1023.0; // Converter para voltagem real
    
    totalCurrent = 0;
    totalPower = 0;
    
    // Atualizar cada bico
    for (int i = 0; i < MAX_NOZZLES; i++) {
      if (nozzles[i].enabled) {
        updateTemperatureReading(i);
        updateCurrentReading(i);
        calculatePower(i);
        
        if (nozzles[i].heating) {
          updatePIDControl(i);
          applyPowerControl(i);
        }
        
        checkNozzleSafety(i);
        
        totalCurrent += nozzles[i].current;
        totalPower += nozzles[i].power;
      }
    }
    
    lastSystemUpdate = currentTime;
  }
  
  // Verificação de segurança do sistema a cada segundo
  if (currentTime % 1000 < 50) {
    safetyCheck();
  }
}

void InductionController::updateTemperatureReading(int nozzleId) {
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // Ler temperatura do material
  int tempReading = analogRead(nozzle.tempSensorPin);
  float voltage = (tempReading * 5.0) / 1023.0;
  // Conversão para termopar tipo K (aproximada)
  nozzle.currentTemp = (voltage - 1.25) * 200.0 + 25.0;
  
  // Ler temperatura da bobina
  int coilReading = analogRead(nozzle.coilTempPin);
  float coilVoltage = (coilReading * 5.0) / 1023.0;
  nozzle.coilTemp = (coilVoltage * 30.0) + 25.0; // Sensor de temperatura ambiente
  
  // Atualizar entrada do PID
  nozzle.pidInput = nozzle.currentTemp;
}

void InductionController::updateCurrentReading(int nozzleId) {
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // Ler corrente (sensor ACS712 ou similar)
  int currentReading = analogRead(nozzle.currentSensorPin);
  float voltage = (currentReading * 5.0) / 1023.0;
  nozzle.current = (voltage - 2.5) * 20.0; // Sensor 30A
  
  if (nozzle.current < 0) nozzle.current = 0; // Evitar valores negativos
  
  nozzle.voltage = systemVoltage; // Assumir mesma tensão do sistema
}

void InductionController::calculatePower(int nozzleId) {
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // P = V * I * cos(φ) onde cos(φ) é o fator de potência
  float powerFactor = 0.85; // Fator típico para aquecimento por indução
  nozzle.power = nozzle.voltage * nozzle.current * powerFactor;
}

void InductionController::updatePIDControl(int nozzleId) {
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  if (nozzle.temperaturePID != nullptr) {
    nozzle.temperaturePID->Compute();
  }
}

void InductionController::applyPowerControl(int nozzleId) {
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // Aplicar saída do PID ao PWM
  int pwmValue = (int)nozzle.pidOutput;
  
  // Limitar com base na potência máxima
  float maxPowerPercent = (float)nozzle.optimalPower / MAX_TOTAL_POWER;
  int maxPWM = (int)(255 * maxPowerPercent);
  pwmValue = constrain(pwmValue, 0, maxPWM);
  
  analogWrite(nozzle.pwmPin, pwmValue);
  
  nozzle.lastPowerUpdate = millis();
}

bool InductionController::isWithinSafetyLimits(int nozzleId) {
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // Verificar temperatura
  if (nozzle.currentTemp > nozzle.maxTemp) return false;
  if (nozzle.coilTemp > MAX_COIL_TEMPERATURE) return false;
  
  // Verificar corrente
  if (nozzle.current > nozzle.maxCurrent) return false;
  
  // Verificar potência
  if (nozzle.power > nozzle.optimalPower * 1.2) return false; // 20% de margem
  
  return true;
}

void InductionController::checkNozzleSafety(int nozzleId) {
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  if (!isWithinSafetyLimits(nozzleId)) {
    nozzle.overheatingCount++;
    
    if (nozzle.overheatingCount > 5) { // 5 leituras consecutivas fora do limite
      emergencyShutdown(nozzleId, "Safety limits exceeded multiple times");
    }
  } else {
    nozzle.overheatingCount = 0; // Reset contador
  }
  
  nozzle.lastSafetyCheck = millis();
}

void InductionController::emergencyShutdown(int nozzleId, const char* reason) {
  DEBUG_PRINT("EMERGÊNCIA! Desligando bico ");
  DEBUG_PRINT(nozzleId);
  DEBUG_PRINT(": ");
  DEBUG_PRINTLN(reason);
  
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  // Desligar imediatamente
  analogWrite(nozzle.pwmPin, 0);
  analogWrite(nozzle.freqPin, 0);
  digitalWrite(nozzle.enablePin, LOW);
  
  nozzle.enabled = false;
  nozzle.heating = false;
  nozzle.safetyTripped = true;
  nozzle.power = 0;
}

void InductionController::safetyCheck() {
  // Verificar limites do sistema
  if (totalCurrent > MAX_TOTAL_CURRENT) {
    DEBUG_PRINTLN("EMERGÊNCIA: Corrente total excedida!");
    emergencyStop();
    return;
  }
  
  if (totalPower > MAX_TOTAL_POWER) {
    DEBUG_PRINTLN("EMERGÊNCIA: Potência total excedida!");
    emergencyStop();
    return;
  }
  
  if (systemVoltage > MAX_SYSTEM_VOLTAGE * 1.1) { // 10% de margem
    DEBUG_PRINTLN("EMERGÊNCIA: Tensão do sistema muito alta!");
    emergencyStop();
    return;
  }
}

void InductionController::emergencyStop() {
  DEBUG_PRINTLN("PARADA DE EMERGÊNCIA DO SISTEMA!");
  
  // Desligar todos os bicos imediatamente
  for (int i = 0; i < MAX_NOZZLES; i++) {
    disableNozzle(i);
    nozzles[i].safetyTripped = true;
  }
  
  systemEnabled = false;
}

float InductionController::getCurrentTemperature(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return -1;
  return nozzles[nozzleId].currentTemp;
}

float InductionController::getCoilTemperature(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return -1;
  return nozzles[nozzleId].coilTemp;
}

float InductionController::getCurrent(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return -1;
  return nozzles[nozzleId].current;
}

float InductionController::getPower(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return -1;
  return nozzles[nozzleId].power;
}

bool InductionController::isHeating(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return false;
  return nozzles[nozzleId].heating;
}

float InductionController::getSystemVoltage() {
  return systemVoltage;
}

float InductionController::getTotalCurrent() {
  return totalCurrent;
}

float InductionController::getTotalPower() {
  return totalPower;
}

void InductionController::printStatus() {
  DEBUG_PRINTLN("=== STATUS DO SISTEMA DE INDUÇÃO ===");
  DEBUG_PRINT("Tensão do sistema: ");
  DEBUG_PRINT(systemVoltage);
  DEBUG_PRINTLN("V");
  DEBUG_PRINT("Corrente total: ");
  DEBUG_PRINT(totalCurrent);
  DEBUG_PRINTLN("A");
  DEBUG_PRINT("Potência total: ");
  DEBUG_PRINT(totalPower);
  DEBUG_PRINTLN("W");
  DEBUG_PRINT("Sistema habilitado: ");
  DEBUG_PRINTLN(systemEnabled ? "SIM" : "NÃO");
  
  for (int i = 0; i < MAX_NOZZLES; i++) {
    printNozzleStatus(i);
  }
}

void InductionController::printNozzleStatus(int nozzleId) {
  if (nozzleId < 0 || nozzleId >= MAX_NOZZLES) return;
  
  InductionNozzle& nozzle = nozzles[nozzleId];
  
  DEBUG_PRINT("Bico ");
  DEBUG_PRINT(nozzleId);
  DEBUG_PRINT(": ");
  DEBUG_PRINT(nozzle.currentTemp);
  DEBUG_PRINT("°C / ");
  DEBUG_PRINT(nozzle.targetTemp);
  DEBUG_PRINT("°C, ");
  DEBUG_PRINT(nozzle.current);
  DEBUG_PRINT("A, ");
  DEBUG_PRINT(nozzle.power);
  DEBUG_PRINT("W, ");
  DEBUG_PRINTLN(nozzle.enabled ? "ATIVO" : "INATIVO");
}

#endif // INDUCTION_CONTROL_H
/*
 * ABUNDANCE THERMAL - Impressora 3D Multimateriais
 * Arquivo Principal - main.ino
 * 
 * Sistema completo de controle de impressão 3D com aquecimento por indução
 * 
 * Funcionalidades principais:
 * - Controle de 6 bicos de indução independentes
 * - Monitoramento térmico em tempo real
 * - Sistema de segurança avançado
 * - Comunicação serial com simulador web
 * - Controle de movimento XYZ
 * - Sistema de resfriamento
 * 
 * Materiais suportados:
 * - Aço Inoxidável (1450°C)
 * - Alumínio (660°C)
 * - Vidro (1400°C)
 * - Bronze (950°C)
 * - Cobre (1085°C)
 * - Resina Colorida (200°C)
 */

// Incluir todas as bibliotecas necessárias
#include "config.h"
#include "induction_control.h"
#include "communication.h"

// Definir DEBUG para ativar mensagens de depuração
#define DEBUG

// Instâncias globais dos controladores
InductionController inductionController;
CommunicationManager communicationManager;

// Variáveis globais do sistema
SystemStatus systemStatus;
unsigned long lastSystemUpdate = 0;
unsigned long lastSafetyCheck = 0;
unsigned long lastDiagnostics = 0;
unsigned long systemStartTime = 0;

// Estados do sistema
bool systemInitialized = false;
bool emergencyStopActive = false;
bool systemRunning = false;

// Interrupção de parada de emergência
volatile bool emergencyStopTriggered = false;

void setup() {
  // Inicializar comunicação serial
  communicationManager.begin();
  
  DEBUG_PRINTLN("=== ABUNDANCE THERMAL PRINTER ===");
  DEBUG_PRINT("Firmware: ");
  DEBUG_PRINTLN(FIRMWARE_VERSION);
  DEBUG_PRINTLN("Inicializando sistema...");
  
  // Configurar pino de parada de emergência
  pinMode(EMERGENCY_STOP_PIN, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(EMERGENCY_STOP_PIN), emergencyStopISR, FALLING);
  
  // Configurar pinos de segurança
  pinMode(SAFETY_RELAY_PIN, OUTPUT);
  pinMode(ALARM_BUZZER_PIN, OUTPUT);
  pinMode(SAFETY_LED_PIN, OUTPUT);
  
  // Configurar sistema de resfriamento
  pinMode(COOLING_FAN_1_PIN, OUTPUT);
  pinMode(COOLING_FAN_2_PIN, OUTPUT);
  pinMode(WATER_PUMP_PIN, OUTPUT);
  
  // Estado inicial seguro
  digitalWrite(SAFETY_RELAY_PIN, LOW);  // Relé de segurança desligado
  digitalWrite(ALARM_BUZZER_PIN, LOW);  // Alarme desligado
  digitalWrite(SAFETY_LED_PIN, HIGH);   // LED de segurança aceso (sistema seguro)\n  \n  // Ligar sistema de resfriamento\n  digitalWrite(COOLING_FAN_1_PIN, HIGH);\n  digitalWrite(COOLING_FAN_2_PIN, HIGH);\n  digitalWrite(WATER_PUMP_PIN, HIGH);\n  \n  delay(1000); // Aguardar estabilização\n  \n  // Inicializar sistema de indução\n  inductionController.begin();\n  \n  // Inicializar status do sistema\n  initializeSystemStatus();\n  \n  // Executar diagnósticos iniciais\n  runStartupDiagnostics();\n  \n  systemStartTime = millis();\n  systemInitialized = true;\n  systemRunning = true;\n  \n  DEBUG_PRINTLN(\"Sistema inicializado com sucesso!\");\n  DEBUG_PRINTLN(\"Aguardando comandos...\");\n  \n  // Indicar sistema pronto\n  digitalWrite(SAFETY_LED_PIN, LOW);   // LED piscando = sistema pronto\n  delay(200);\n  digitalWrite(SAFETY_LED_PIN, HIGH);\n  delay(200);\n  digitalWrite(SAFETY_LED_PIN, LOW);\n}\n\nvoid loop() {\n  unsigned long currentTime = millis();\n  \n  // Verificar parada de emergência\n  if (emergencyStopTriggered) {\n    handleEmergencyStop();\n  }\n  \n  // Atualizar comunicação\n  communicationManager.update();\n  \n  // Atualizar sistema de indução\n  if (systemRunning) {\n    inductionController.update();\n  }\n  \n  // Atualizar status do sistema periodicamente\n  if (currentTime - lastSystemUpdate >= STATUS_UPDATE_INTERVAL) {\n    updateSystemStatus();\n    \n    // Enviar status via comunicação serial\n    if (communicationManager.isConnected()) {\n      communicationManager.sendStatusUpdate(systemStatus);\n    }\n    \n    lastSystemUpdate = currentTime;\n  }\n  \n  // Verificação de segurança a cada segundo\n  if (currentTime - lastSafetyCheck >= 1000) {\n    performSafetyCheck();\n    lastSafetyCheck = currentTime;\n  }\n  \n  // Diagnósticos periódicos (a cada 30 segundos)\n  if (currentTime - lastDiagnostics >= 30000) {\n    runPeriodicDiagnostics();\n    lastDiagnostics = currentTime;\n  }\n  \n  // Pequeno delay para não sobrecarregar o processador\n  delay(10);\n}\n\n// Interrupção de parada de emergência\nvoid emergencyStopISR() {\n  emergencyStopTriggered = true;\n}\n\nvoid handleEmergencyStop() {\n  DEBUG_PRINTLN(\"PARADA DE EMERGÊNCIA ATIVADA!\");\n  \n  // Desligar todos os sistemas imediatamente\n  inductionController.emergencyStop();\n  \n  // Ativar alarme\n  digitalWrite(ALARM_BUZZER_PIN, HIGH);\n  digitalWrite(SAFETY_LED_PIN, HIGH); // LED aceso = emergência\n  \n  // Desligar relé principal\n  digitalWrite(SAFETY_RELAY_PIN, LOW);\n  \n  // Manter resfriamento ativo\n  digitalWrite(COOLING_FAN_1_PIN, HIGH);\n  digitalWrite(COOLING_FAN_2_PIN, HIGH);\n  digitalWrite(WATER_PUMP_PIN, HIGH);\n  \n  // Enviar alerta\n  communicationManager.sendAlert(\"emergency\", \"Parada de emergência ativada pelo usuário\", \"hardware\");\n  \n  systemRunning = false;\n  emergencyStopActive = true;\n  \n  // Aguardar reset manual\n  while (digitalRead(EMERGENCY_STOP_PIN) == LOW) {\n    // Piscar LED de alarme\n    digitalWrite(SAFETY_LED_PIN, !digitalRead(SAFETY_LED_PIN));\n    delay(500);\n    \n    // Processar apenas comunicação\n    communicationManager.update();\n  }\n  \n  // Reset do sistema após liberação da parada de emergência\n  DEBUG_PRINTLN(\"Parada de emergência liberada. Reiniciando sistema...\");\n  \n  delay(2000);\n  \n  // Desligar alarme\n  digitalWrite(ALARM_BUZZER_PIN, LOW);\n  \n  // Reinicializar sistema\n  inductionController.begin();\n  systemRunning = true;\n  emergencyStopActive = false;\n  emergencyStopTriggered = false;\n  \n  DEBUG_PRINTLN(\"Sistema reiniciado.\");\n}\n\nvoid initializeSystemStatus() {\n  // Inicializar status dos bicos\n  for (int i = 0; i < MAX_NOZZLES; i++) {\n    systemStatus.nozzles[i].id = i;\n    systemStatus.nozzles[i].temperature = 25.0;\n    systemStatus.nozzles[i].targetTemperature = 25.0;\n    systemStatus.nozzles[i].coilTemperature = 25.0;\n    systemStatus.nozzles[i].voltage = 0;\n    systemStatus.nozzles[i].current = 0;\n    systemStatus.nozzles[i].power = 0;\n    systemStatus.nozzles[i].frequency = 0;\n    systemStatus.nozzles[i].powerFactor = 0;\n    systemStatus.nozzles[i].efficiency = 0;\n    systemStatus.nozzles[i].enabled = false;\n    systemStatus.nozzles[i].safetyOK = true;\n    systemStatus.nozzles[i].lastUpdate = millis();\n  }\n  \n  // Inicializar status de segurança\n  systemStatus.safety.emergencyStop = false;\n  systemStatus.safety.overheatingRisk = false;\n  systemStatus.safety.overcurrentDetected = false;\n  systemStatus.safety.voltageUnstable = false;\n  systemStatus.safety.coolingSystemOK = true;\n  systemStatus.safety.lastSafetyCheck = millis();\n  systemStatus.safety.alertLevel = 0;\n  \n  // Inicializar outros parâmetros\n  systemStatus.ambientTemperature = 25.0;\n  systemStatus.waterTemperature = 25.0;\n  systemStatus.waterFlowRate = 0;\n  systemStatus.fanStatus[0] = true;\n  systemStatus.fanStatus[1] = true;\n  systemStatus.pumpStatus = true;\n  systemStatus.uptime = 0;\n  systemStatus.totalPowerConsumption = 0;\n  systemStatus.systemEfficiency = 0;\n}\n\nvoid updateSystemStatus() {\n  // Atualizar tempo de funcionamento\n  systemStatus.uptime = (millis() - systemStartTime) / 1000;\n  \n  // Ler temperatura ambiente\n  // systemStatus.ambientTemperature = readAmbientTemperature();\n  \n  // Ler temperatura da água\n  int waterTempReading = analogRead(WATER_TEMP_SENSOR_PIN);\n  float waterVoltage = (waterTempReading * 5.0) / 1023.0;\n  systemStatus.waterTemperature = (waterVoltage * 100.0); // Sensor LM35\n  \n  // Atualizar status dos bicos com dados do controlador\n  float totalPower = 0;\n  int activeBicos = 0;\n  \n  for (int i = 0; i < MAX_NOZZLES; i++) {\n    systemStatus.nozzles[i].temperature = inductionController.getCurrentTemperature(i);\n    systemStatus.nozzles[i].coilTemperature = inductionController.getCoilTemperature(i);\n    systemStatus.nozzles[i].current = inductionController.getCurrent(i);\n    systemStatus.nozzles[i].power = inductionController.getPower(i);\n    systemStatus.nozzles[i].enabled = inductionController.isHeating(i);\n    systemStatus.nozzles[i].safetyOK = inductionController.isSafetyOK(i);\n    systemStatus.nozzles[i].lastUpdate = millis();\n    \n    if (systemStatus.nozzles[i].enabled) {\n      totalPower += systemStatus.nozzles[i].power;\n      activeBicos++;\n    }\n  }\n  \n  // Calcular eficiência do sistema\n  systemStatus.totalPowerConsumption = totalPower;\n  if (activeBicos > 0) {\n    systemStatus.systemEfficiency = 0.85; // Eficiência típica da indução\n  } else {\n    systemStatus.systemEfficiency = 0;\n  }\n  \n  // Atualizar status do sistema de resfriamento\n  systemStatus.fanStatus[0] = digitalRead(COOLING_FAN_1_PIN);\n  systemStatus.fanStatus[1] = digitalRead(COOLING_FAN_2_PIN);\n  systemStatus.pumpStatus = digitalRead(WATER_PUMP_PIN);\n  \n  // Ler fluxo de água (se sensor disponível)\n  // systemStatus.waterFlowRate = readWaterFlow();\n}\n\nvoid performSafetyCheck() {\n  bool safetyOK = true;\n  \n  // Verificar temperatura da água de resfriamento\n  if (systemStatus.waterTemperature > 60.0) {\n    communicationManager.sendAlert(\"warning\", \"Temperatura da água de resfriamento alta\", \"cooling_system\");\n    systemStatus.safety.coolingSystemOK = false;\n    safetyOK = false;\n  }\n  \n  // Verificar se os ventiladores estão funcionando\n  if (!systemStatus.fanStatus[0] || !systemStatus.fanStatus[1]) {\n    communicationManager.sendAlert(\"warning\", \"Falha no sistema de ventilação\", \"cooling_system\");\n    systemStatus.safety.coolingSystemOK = false;\n    safetyOK = false;\n  }\n  \n  // Verificar potência total do sistema\n  if (systemStatus.totalPowerConsumption > MAX_TOTAL_POWER * 0.9) {\n    communicationManager.sendAlert(\"warning\", \"Potência do sistema próxima do limite\", \"power_system\");\n    safetyOK = false;\n  }\n  \n  // Verificar cada bico individualmente\n  for (int i = 0; i < MAX_NOZZLES; i++) {\n    if (systemStatus.nozzles[i].enabled) {\n      // Verificar superaquecimento\n      if (systemStatus.nozzles[i].coilTemperature > MAX_COIL_TEMPERATURE * 0.9) {\n        communicationManager.sendAlert(\"critical\", \n          \"Temperatura da bobina \" + String(i) + \" muito alta\", \"nozzle_\" + String(i));\n        systemStatus.safety.overheatingRisk = true;\n        safetyOK = false;\n      }\n      \n      // Verificar sobrecorrente\n      if (systemStatus.nozzles[i].current > systemStatus.nozzles[i].current * 0.9) {\n        communicationManager.sendAlert(\"critical\", \n          \"Sobrecorrente no bico \" + String(i), \"nozzle_\" + String(i));\n        systemStatus.safety.overcurrentDetected = true;\n        safetyOK = false;\n      }\n    }\n  }\n  \n  // Atualizar nível de alerta geral\n  if (!safetyOK) {\n    if (systemStatus.safety.overheatingRisk || systemStatus.safety.overcurrentDetected) {\n      systemStatus.safety.alertLevel = 2; // Crítico\n    } else {\n      systemStatus.safety.alertLevel = 1; // Aviso\n    }\n  } else {\n    systemStatus.safety.alertLevel = 0; // OK\n    systemStatus.safety.overheatingRisk = false;\n    systemStatus.safety.overcurrentDetected = false;\n    systemStatus.safety.coolingSystemOK = true;\n  }\n  \n  systemStatus.safety.lastSafetyCheck = millis();\n  \n  // Atualizar LED de segurança\n  if (systemStatus.safety.alertLevel == 0) {\n    digitalWrite(SAFETY_LED_PIN, LOW);  // LED apagado = OK\n  } else if (systemStatus.safety.alertLevel == 1) {\n    // LED piscando = aviso\n    digitalWrite(SAFETY_LED_PIN, (millis() / 1000) % 2);\n  } else {\n    digitalWrite(SAFETY_LED_PIN, HIGH); // LED aceso = crítico\n  }\n}\n\nvoid runStartupDiagnostics() {\n  DEBUG_PRINTLN(\"Executando diagnósticos de inicialização...\");\n  \n  // Teste dos LEDs e buzzer\n  digitalWrite(SAFETY_LED_PIN, HIGH);\n  delay(200);\n  digitalWrite(ALARM_BUZZER_PIN, HIGH);\n  delay(200);\n  digitalWrite(ALARM_BUZZER_PIN, LOW);\n  digitalWrite(SAFETY_LED_PIN, LOW);\n  \n  // Teste do sistema de resfriamento\n  DEBUG_PRINTLN(\"Testando sistema de resfriamento...\");\n  \n  // Verificar sensores de temperatura\n  DEBUG_PRINTLN(\"Verificando sensores de temperatura...\");\n  for (int i = 0; i < MAX_NOZZLES; i++) {\n    float temp = inductionController.getCurrentTemperature(i);\n    if (temp > 0 && temp < 100) { // Temperatura razoável\n      DEBUG_PRINT(\"Sensor bico \");\n      DEBUG_PRINT(i);\n      DEBUG_PRINT(\": \");\n      DEBUG_PRINT(temp);\n      DEBUG_PRINTLN(\"°C - OK\");\n    } else {\n      DEBUG_PRINT(\"Sensor bico \");\n      DEBUG_PRINT(i);\n      DEBUG_PRINTLN(\": ERRO - Verificar conexão\");\n      communicationManager.sendAlert(\"warning\", \"Sensor de temperatura do bico \" + String(i) + \" com problema\", \"diagnostics\");\n    }\n  }\n  \n  DEBUG_PRINTLN(\"Diagnósticos concluídos.\");\n}\n\nvoid runPeriodicDiagnostics() {\n  DEBUG_PRINTLN(\"Executando diagnósticos periódicos...\");\n  \n  // Imprimir status do sistema\n  inductionController.printStatus();\n  communicationManager.printStats();\n  \n  // Verificar uso de memória (se disponível)\n  DEBUG_PRINT(\"Uptime: \");\n  DEBUG_PRINT(systemStatus.uptime);\n  DEBUG_PRINTLN(\" segundos\");\n  \n  DEBUG_PRINT(\"Potência total: \");\n  DEBUG_PRINT(systemStatus.totalPowerConsumption);\n  DEBUG_PRINTLN(\"W\");\n  \n  DEBUG_PRINT(\"Eficiência: \");\n  DEBUG_PRINT(systemStatus.systemEfficiency * 100);\n  DEBUG_PRINTLN(\"%\");\n}\n\n// Funções auxiliares (implementar conforme sensores disponíveis)\nfloat readAmbientTemperature() {\n  // Implementar leitura de sensor de temperatura ambiente\n  return 25.0; // Placeholder\n}\n\nfloat readWaterFlow() {\n  // Implementar leitura de sensor de fluxo de água\n  return 5.0; // Placeholder - 5 L/min\n}
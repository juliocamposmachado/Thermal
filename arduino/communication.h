/*
 * ABUNDANCE THERMAL - Sistema de Comunicação
 * Protocolo de comunicação serial para interface com simulador web
 * 
 * Protocolo JSON para troca de dados em tempo real:
 * - Status dos bicos (temperatura, corrente, potência)
 * - Comandos de controle (ligar/desligar, configurar material)
 * - Alertas de segurança
 * - Dados de telemetria
 */

#ifndef COMMUNICATION_H
#define COMMUNICATION_H

#include "config.h"
#include <ArduinoJson.h>

class CommunicationManager {
private:
  unsigned long lastHeartbeat;
  unsigned long lastStatusUpdate;
  unsigned long lastCommandReceived;
  bool connectionActive;
  String inputBuffer;
  
  // Buffers para JSON
  StaticJsonDocument<1024> statusDoc;
  StaticJsonDocument<512> commandDoc;
  StaticJsonDocument<256> responseDoc;
  
  // Contadores
  unsigned long messagesSent;
  unsigned long messagesReceived;
  unsigned long errors;

public:
  CommunicationManager();
  
  // Inicialização
  void begin();
  
  // Loop principal
  void update();
  void processIncomingCommands();
  void sendStatusUpdate(SystemStatus& status);
  void sendHeartbeat();
  
  // Comandos específicos
  bool handleCommand(const String& command);
  void sendResponse(const String& command, bool success, const String& message = "");
  void sendAlert(const String& type, const String& message, const String& source);
  
  // Status da conexão
  bool isConnected();
  void resetConnection();
  
  // Diagnósticos
  void printStats();
};

// Implementação da classe CommunicationManager
CommunicationManager::CommunicationManager() {
  lastHeartbeat = 0;
  lastStatusUpdate = 0;
  lastCommandReceived = 0;
  connectionActive = false;
  messagesSent = 0;
  messagesReceived = 0;
  errors = 0;
}

void CommunicationManager::begin() {
  Serial.begin(SERIAL_BAUDRATE);
  
  // Aguardar estabilização da comunicação serial
  while (!Serial) {
    delay(10);
  }
  
  DEBUG_PRINTLN("Sistema de comunicação inicializado");
  DEBUG_PRINT("Baudrate: ");
  DEBUG_PRINTLN(SERIAL_BAUDRATE);
  
  // Enviar mensagem de inicialização
  responseDoc.clear();
  responseDoc["type"] = "system_startup";
  responseDoc["firmware"] = FIRMWARE_VERSION;
  responseDoc["timestamp"] = millis();
  responseDoc["nozzles"] = MAX_NOZZLES;
  
  serializeJson(responseDoc, Serial);
  Serial.println();
  
  connectionActive = true;
  lastHeartbeat = millis();
}

void CommunicationManager::update() {
  unsigned long currentTime = millis();
  
  // Processar comandos recebidos
  processIncomingCommands();
  
  // Enviar heartbeat periodicamente
  if (currentTime - lastHeartbeat >= HEARTBEAT_INTERVAL) {
    sendHeartbeat();
    lastHeartbeat = currentTime;
  }
  
  // Verificar timeout de conexão
  if (currentTime - lastCommandReceived > COMMUNICATION_TIMEOUT) {
    if (connectionActive) {
      DEBUG_PRINTLN("Timeout de comunicação detectado");
      connectionActive = false;
    }
  }
}

void CommunicationManager::processIncomingCommands() {
  while (Serial.available()) {
    char c = Serial.read();
    
    if (c == '\n' || c == '\r') {
      if (inputBuffer.length() > 0) {
        // Processar comando
        if (handleCommand(inputBuffer)) {
          messagesReceived++;
          lastCommandReceived = millis();
          connectionActive = true;
        } else {
          errors++;
        }
        inputBuffer = "";
      }
    } else {
      inputBuffer += c;
      
      // Limitar tamanho do buffer
      if (inputBuffer.length() > 512) {
        inputBuffer = "";
        errors++;
        sendResponse("error", false, "Buffer overflow");
      }
    }
  }
}

bool CommunicationManager::handleCommand(const String& command) {
  // Parse do JSON
  DeserializationError error = deserializeJson(commandDoc, command);
  
  if (error) {
    DEBUG_PRINT("Erro ao fazer parse do JSON: ");
    DEBUG_PRINTLN(error.c_str());
    sendResponse("parse_error", false, error.c_str());
    return false;
  }
  
  String cmd = commandDoc["command"].as<String>();
  DEBUG_PRINT("Comando recebido: ");
  DEBUG_PRINTLN(cmd);
  
  // Processar diferentes tipos de comandos
  if (cmd == "enable_nozzle") {
    int nozzleId = commandDoc["nozzle_id"];
    String material = commandDoc["material"].as<String>();
    
    // Aqui você chamaria o InductionController
    // bool success = inductionController.enableNozzle(nozzleId, material.c_str());
    bool success = true; // Simulado para compilação
    
    sendResponse(cmd, success, success ? "Bico habilitado" : "Erro ao habilitar bico");
    return success;
    
  } else if (cmd == "disable_nozzle") {
    int nozzleId = commandDoc["nozzle_id"];
    
    // bool success = inductionController.disableNozzle(nozzleId);
    bool success = true; // Simulado
    
    sendResponse(cmd, success, success ? "Bico desabilitado" : "Erro ao desabilitar bico");
    return success;
    
  } else if (cmd == "start_heating") {
    int nozzleId = commandDoc["nozzle_id"];
    
    // bool success = inductionController.startHeating(nozzleId);
    bool success = true; // Simulado
    
    sendResponse(cmd, success, success ? "Aquecimento iniciado" : "Erro ao iniciar aquecimento");
    return success;
    
  } else if (cmd == "stop_heating") {
    int nozzleId = commandDoc["nozzle_id"];
    
    // bool success = inductionController.stopHeating(nozzleId);
    bool success = true; // Simulado
    
    sendResponse(cmd, success, success ? "Aquecimento parado" : "Erro ao parar aquecimento");
    return success;
    
  } else if (cmd == "set_temperature") {
    int nozzleId = commandDoc["nozzle_id"];
    float temperature = commandDoc["temperature"];
    
    // bool success = inductionController.setTargetTemperature(nozzleId, temperature);
    bool success = true; // Simulado
    
    sendResponse(cmd, success, success ? "Temperatura configurada" : "Erro ao configurar temperatura");
    return success;
    
  } else if (cmd == "emergency_stop") {
    // inductionController.emergencyStop();
    sendResponse(cmd, true, "Parada de emergência ativada");
    return true;
    
  } else if (cmd == "get_status") {
    // Enviar status imediatamente
    // SystemStatus status = getSystemStatus();
    // sendStatusUpdate(status);
    sendResponse(cmd, true, "Status enviado");
    return true;
    
  } else if (cmd == "ping") {
    sendResponse("pong", true, "Conexão OK");
    return true;
    
  } else if (cmd == "reset_system") {
    sendResponse(cmd, true, "Sistema reiniciando...");
    delay(1000);
    // Reiniciar sistema ou apenas resetar variáveis
    return true;
    
  } else {
    sendResponse("unknown_command", false, "Comando não reconhecido: " + cmd);
    return false;
  }
}

void CommunicationManager::sendResponse(const String& command, bool success, const String& message) {
  responseDoc.clear();
  responseDoc["type"] = "response";
  responseDoc["command"] = command;
  responseDoc["success"] = success;
  responseDoc["message"] = message;
  responseDoc["timestamp"] = millis();
  
  serializeJson(responseDoc, Serial);
  Serial.println();
  
  messagesSent++;
}

void CommunicationManager::sendStatusUpdate(SystemStatus& status) {
  statusDoc.clear();
  statusDoc["type"] = "status_update";
  statusDoc["timestamp"] = millis();
  
  // Status geral do sistema
  statusDoc["system"]["uptime"] = status.uptime;
  statusDoc["system"]["ambient_temp"] = status.ambientTemperature;
  statusDoc["system"]["water_temp"] = status.waterTemperature;
  statusDoc["system"]["water_flow"] = status.waterFlowRate;
  statusDoc["system"]["total_power"] = status.totalPowerConsumption;
  statusDoc["system"]["efficiency"] = status.systemEfficiency;
  
  // Status dos bicos
  JsonArray nozzles = statusDoc.createNestedArray("nozzles");
  for (int i = 0; i < MAX_NOZZLES; i++) {
    JsonObject nozzle = nozzles.createNestedObject();
    nozzle["id"] = status.nozzles[i].id;
    nozzle["temperature"] = status.nozzles[i].temperature;
    nozzle["target_temp"] = status.nozzles[i].targetTemperature;
    nozzle["coil_temp"] = status.nozzles[i].coilTemperature;
    nozzle["voltage"] = status.nozzles[i].voltage;
    nozzle["current"] = status.nozzles[i].current;
    nozzle["power"] = status.nozzles[i].power;
    nozzle["frequency"] = status.nozzles[i].frequency;
    nozzle["power_factor"] = status.nozzles[i].powerFactor;
    nozzle["efficiency"] = status.nozzles[i].efficiency;
    nozzle["enabled"] = status.nozzles[i].enabled;
    nozzle["safety_ok"] = status.nozzles[i].safetyOK;
  }
  
  // Status de segurança
  statusDoc["safety"]["emergency_stop"] = status.safety.emergencyStop;
  statusDoc["safety"]["overheating_risk"] = status.safety.overheatingRisk;
  statusDoc["safety"]["overcurrent"] = status.safety.overcurrentDetected;
  statusDoc["safety"]["voltage_unstable"] = status.safety.voltageUnstable;
  statusDoc["safety"]["cooling_system"] = status.safety.coolingSystemOK;
  statusDoc["safety"]["alert_level"] = status.safety.alertLevel;
  
  // Status do sistema de resfriamento
  JsonArray fans = statusDoc.createNestedArray("fans");
  for (int i = 0; i < 2; i++) {
    fans.add(status.fanStatus[i]);
  }
  statusDoc["pump_status"] = status.pumpStatus;
  
  serializeJson(statusDoc, Serial);
  Serial.println();
  
  messagesSent++;
  lastStatusUpdate = millis();
}

void CommunicationManager::sendHeartbeat() {
  responseDoc.clear();
  responseDoc["type"] = "heartbeat";
  responseDoc["timestamp"] = millis();
  responseDoc["uptime"] = millis() / 1000;
  responseDoc["connection"] = connectionActive;
  responseDoc["messages_sent"] = messagesSent;
  responseDoc["messages_received"] = messagesReceived;
  responseDoc["errors"] = errors;
  
  serializeJson(responseDoc, Serial);
  Serial.println();
  
  messagesSent++;
}

void CommunicationManager::sendAlert(const String& type, const String& message, const String& source) {
  responseDoc.clear();
  responseDoc["type"] = "alert";
  responseDoc["alert_type"] = type;
  responseDoc["message"] = message;
  responseDoc["source"] = source;
  responseDoc["timestamp"] = millis();
  
  // Determinar prioridade
  if (type == "critical" || type == "emergency") {
    responseDoc["priority"] = "high";
  } else if (type == "warning") {
    responseDoc["priority"] = "medium";
  } else {
    responseDoc["priority"] = "low";
  }
  
  serializeJson(responseDoc, Serial);
  Serial.println();
  
  messagesSent++;
  
  DEBUG_PRINT("Alerta enviado: ");
  DEBUG_PRINT(type);
  DEBUG_PRINT(" - ");
  DEBUG_PRINTLN(message);
}

bool CommunicationManager::isConnected() {
  return connectionActive;
}

void CommunicationManager::resetConnection() {
  connectionActive = false;
  lastCommandReceived = 0;
  inputBuffer = "";
  
  DEBUG_PRINTLN("Conexão resetada");
}

void CommunicationManager::printStats() {
  DEBUG_PRINTLN("=== ESTATÍSTICAS DE COMUNICAÇÃO ===");
  DEBUG_PRINT("Conexão ativa: ");
  DEBUG_PRINTLN(connectionActive ? "SIM" : "NÃO");
  DEBUG_PRINT("Mensagens enviadas: ");
  DEBUG_PRINTLN(messagesSent);
  DEBUG_PRINT("Mensagens recebidas: ");
  DEBUG_PRINTLN(messagesReceived);
  DEBUG_PRINT("Erros: ");
  DEBUG_PRINTLN(errors);
  DEBUG_PRINT("Último comando: ");
  DEBUG_PRINT((millis() - lastCommandReceived) / 1000);
  DEBUG_PRINTLN("s atrás");
  DEBUG_PRINT("Último status: ");
  DEBUG_PRINT((millis() - lastStatusUpdate) / 1000);
  DEBUG_PRINTLN("s atrás");
}

// Funções auxiliares para facilitar o uso
namespace Communication {
  // Instância global
  extern CommunicationManager comm;
  
  // Shortcuts para funções mais usadas
  inline void sendAlert(const String& type, const String& message, const String& source = "system") {
    comm.sendAlert(type, message, source);
  }
  
  inline void sendEmergencyAlert(const String& message, const String& source = "safety") {
    comm.sendAlert("emergency", message, source);
  }
  
  inline void sendWarningAlert(const String& message, const String& source = "system") {
    comm.sendAlert("warning", message, source);
  }
  
  inline void sendInfoAlert(const String& message, const String& source = "system") {
    comm.sendAlert("info", message, source);
  }
}

#endif // COMMUNICATION_H
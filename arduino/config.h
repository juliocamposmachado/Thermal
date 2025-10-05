/*
 * ABUNDANCE THERMAL - Impressora 3D Multimateriais
 * Configurações de Hardware e Calibração
 * 
 * Sistema de aquecimento por indução com 6 bicos independentes
 * Materiais suportados: Aço, Alumínio, Vidro, Bronze, Cobre, Resinas
 */

#ifndef CONFIG_H
#define CONFIG_H

// ==================== CONFIGURAÇÕES GERAIS ====================
#define FIRMWARE_VERSION "1.0.0"
#define MAX_NOZZLES 6
#define SERIAL_BAUDRATE 115200
#define LOOP_FREQUENCY 100 // Hz

// ==================== PINOS DOS BICOS DE INDUÇÃO ====================
// Cada bico tem controle PWM independente para frequência e potência
#define NOZZLE_A_PWM_PIN 3      // Aço Inoxidável
#define NOZZLE_A_FREQ_PIN 4
#define NOZZLE_A_ENABLE_PIN 5

#define NOZZLE_B_PWM_PIN 6      // Alumínio  
#define NOZZLE_B_FREQ_PIN 7
#define NOZZLE_B_ENABLE_PIN 8

#define NOZZLE_C_PWM_PIN 9      // Vidro
#define NOZZLE_C_FREQ_PIN 10
#define NOZZLE_C_ENABLE_PIN 11

#define NOZZLE_D_PWM_PIN 12     // Resina Colorida
#define NOZZLE_D_FREQ_PIN 13
#define NOZZLE_D_ENABLE_PIN 22

#define NOZZLE_E_PWM_PIN 23     // Bronze
#define NOZZLE_E_FREQ_PIN 24
#define NOZZLE_E_ENABLE_PIN 25

#define NOZZLE_F_PWM_PIN 26     // Cobre
#define NOZZLE_F_FREQ_PIN 27
#define NOZZLE_F_ENABLE_PIN 28

// ==================== SENSORES DE TEMPERATURA ====================
// Termopares tipo K para altas temperaturas
#define TEMP_SENSOR_A A0        // Bico A (Aço)
#define TEMP_SENSOR_B A1        // Bico B (Alumínio)
#define TEMP_SENSOR_C A2        // Bico C (Vidro)
#define TEMP_SENSOR_D A3        // Bico D (Resina)
#define TEMP_SENSOR_E A4        // Bico E (Bronze)
#define TEMP_SENSOR_F A5        // Bico F (Cobre)

// Temperaturas das bobinas de indução
#define COIL_TEMP_A A6
#define COIL_TEMP_B A7
#define COIL_TEMP_C A8
#define COIL_TEMP_D A9
#define COIL_TEMP_E A10
#define COIL_TEMP_F A11

// ==================== SENSORES ELÉTRICOS ====================
#define VOLTAGE_SENSOR_PIN A12  // Sensor de tensão
#define CURRENT_SENSOR_A A13    // Corrente bico A
#define CURRENT_SENSOR_B A14    // Corrente bico B
#define CURRENT_SENSOR_C A15    // Corrente bico C
// Continuar com outros sensores conforme disponibilidade

// ==================== SISTEMA DE SEGURANÇA ====================
#define EMERGENCY_STOP_PIN 2    // Botão de parada de emergência (interrupção)
#define SAFETY_RELAY_PIN 29     // Relé principal de segurança
#define ALARM_BUZZER_PIN 30     // Buzzer de alarme
#define SAFETY_LED_PIN 31       // LED de status de segurança

// ==================== SISTEMA DE RESFRIAMENTO ====================
#define COOLING_FAN_1_PIN 32    // Ventilador 1
#define COOLING_FAN_2_PIN 33    // Ventilador 2
#define WATER_PUMP_PIN 34       // Bomba d'água
#define WATER_FLOW_SENSOR_PIN 35 // Sensor de fluxo d'água
#define WATER_TEMP_SENSOR_PIN A16 // Temperatura da água

// ==================== MOTORES DE MOVIMENTO ====================
// Stepper motors para eixos X, Y, Z
#define MOTOR_X_STEP_PIN 36
#define MOTOR_X_DIR_PIN 37
#define MOTOR_X_ENABLE_PIN 38

#define MOTOR_Y_STEP_PIN 39
#define MOTOR_Y_DIR_PIN 40
#define MOTOR_Y_ENABLE_PIN 41

#define MOTOR_Z_STEP_PIN 42
#define MOTOR_Z_DIR_PIN 43
#define MOTOR_Z_ENABLE_PIN 44

// Endstops
#define X_MIN_ENDSTOP_PIN 45
#define Y_MIN_ENDSTOP_PIN 46
#define Z_MIN_ENDSTOP_PIN 47

// ==================== PARÂMETROS DE MATERIAIS ====================
// Configurações específicas para cada material

// Aço Inoxidável (Bico A)
#define STEEL_TARGET_TEMP 1450      // °C
#define STEEL_MAX_TEMP 1600         // °C
#define STEEL_OPTIMAL_POWER 15000   // W
#define STEEL_OPTIMAL_FREQ 25000    // Hz
#define STEEL_MAX_CURRENT 85        // A
#define STEEL_HEATING_TIME 8000     // ms

// Alumínio (Bico B)  
#define ALUMINUM_TARGET_TEMP 660
#define ALUMINUM_MAX_TEMP 750
#define ALUMINUM_OPTIMAL_POWER 8000
#define ALUMINUM_OPTIMAL_FREQ 50000
#define ALUMINUM_MAX_CURRENT 60
#define ALUMINUM_HEATING_TIME 5000

// Vidro (Bico C)
#define GLASS_TARGET_TEMP 1400
#define GLASS_MAX_TEMP 1500
#define GLASS_OPTIMAL_POWER 12000
#define GLASS_OPTIMAL_FREQ 15000
#define GLASS_MAX_CURRENT 70
#define GLASS_HEATING_TIME 10000

// Resina Colorida (Bico D)
#define RESIN_TARGET_TEMP 200
#define RESIN_MAX_TEMP 300
#define RESIN_OPTIMAL_POWER 2000
#define RESIN_OPTIMAL_FREQ 100000
#define RESIN_MAX_CURRENT 15
#define RESIN_HEATING_TIME 2000

// Bronze (Bico E)
#define BRONZE_TARGET_TEMP 950
#define BRONZE_MAX_TEMP 1100
#define BRONZE_OPTIMAL_POWER 10000
#define BRONZE_OPTIMAL_FREQ 30000
#define BRONZE_MAX_CURRENT 65
#define BRONZE_HEATING_TIME 6000

// Cobre (Bico F)
#define COPPER_TARGET_TEMP 1085
#define COPPER_MAX_TEMP 1200
#define COPPER_OPTIMAL_POWER 12000
#define COPPER_OPTIMAL_FREQ 40000
#define COPPER_MAX_CURRENT 75
#define COPPER_HEATING_TIME 6000

// ==================== LIMITES DE SEGURANÇA ====================
#define MAX_COIL_TEMPERATURE 150   // °C - Temperatura máxima da bobina
#define MAX_SYSTEM_VOLTAGE 240     // V
#define MAX_TOTAL_CURRENT 300      // A - Corrente total máxima
#define MAX_TOTAL_POWER 50000      // W - Potência total máxima
#define OVERHEAT_THRESHOLD 0.95    // 95% da temperatura máxima
#define OVERCURRENT_THRESHOLD 0.9  // 90% da corrente máxima

// ==================== CONFIGURAÇÕES DE COMUNICAÇÃO ====================
#define COMMUNICATION_TIMEOUT 5000  // ms
#define HEARTBEAT_INTERVAL 1000     // ms
#define STATUS_UPDATE_INTERVAL 100  // ms

// ==================== PID CONTROLLERS ====================
// Parâmetros PID para controle de temperatura
#define DEFAULT_KP 2.0
#define DEFAULT_KI 0.1
#define DEFAULT_KD 0.5

// PID específico para cada material
struct MaterialPID {
  float kp, ki, kd;
  int targetTemp;
  int maxTemp;
  int optimalPower;
  int optimalFreq;
  int maxCurrent;
};

// ==================== ESTRUTURAS DE DADOS ====================
struct NozzleStatus {
  int id;
  float temperature;
  float targetTemperature;
  float coilTemperature;
  float voltage;
  float current;
  float power;
  int frequency;
  float powerFactor;
  float efficiency;
  bool enabled;
  bool safetyOK;
  unsigned long lastUpdate;
};

struct SafetyStatus {
  bool emergencyStop;
  bool overheatingRisk;
  bool overcurrentDetected;
  bool voltageUnstable;
  bool coolingSystemOK;
  unsigned long lastSafetyCheck;
  int alertLevel; // 0=OK, 1=Warning, 2=Critical
};

struct SystemStatus {
  NozzleStatus nozzles[MAX_NOZZLES];
  SafetyStatus safety;
  float ambientTemperature;
  float waterTemperature;
  float waterFlowRate;
  bool fanStatus[2];
  bool pumpStatus;
  unsigned long uptime;
  float totalPowerConsumption;
  float systemEfficiency;
};

// ==================== MACROS UTEIS ====================
#define CELSIUS_TO_ADC(temp) ((temp * 1024) / 1250) // Conversão aproximada
#define ADC_TO_CELSIUS(adc) ((adc * 1250) / 1024)
#define CONSTRAIN_POWER(power) constrain(power, 0, MAX_TOTAL_POWER)
#define CONSTRAIN_TEMP(temp, material) constrain(temp, 0, material##_MAX_TEMP)

// ==================== DEBUG E LOGS ====================
#ifdef DEBUG
  #define DEBUG_PRINT(x) Serial.print(x)
  #define DEBUG_PRINTLN(x) Serial.println(x)
#else
  #define DEBUG_PRINT(x)
  #define DEBUG_PRINTLN(x)
#endif

#endif // CONFIG_H
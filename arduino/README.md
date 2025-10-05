# 🔥 Arduino - Impressora 3D Multimateriais

Sistema de controle Arduino para impressora 3D com aquecimento por indução multimateriais.

## 📋 Arquivos do Projeto

### Principais
- **`main.ino`** - Código principal com setup() e loop()
- **`config.h`** - Configurações de hardware e parâmetros
- **`induction_control.h`** - Controle dos bicos de indução
- **`communication.h`** - Comunicação serial com simulador web
- **`sensors.h`** - Sistema de leitura de sensores

## 🎯 Funcionalidades

### ⚡ Sistema de Indução
- **6 bicos independentes** com controle PWM de potência e frequência
- **Controle PID** para estabilização de temperatura
- **Monitoramento térmico** em tempo real
- **Proteção contra sobrecarga** e superaquecimento

### 🌡️ Sensores
- **Termopares tipo K** para temperatura dos materiais (até 1600°C)
- **Sensores LM35** para temperatura das bobinas
- **Sensores ACS712** para monitoramento de corrente
- **Divisor de tensão** para voltagem do sistema
- **Sensor de temperatura da água** de resfriamento

### 🛡️ Segurança
- **Parada de emergência** por interrupção externa
- **Monitoramento contínuo** de limites de segurança
- **Alarmes visuais e sonoros**
- **Desligamento automático** em caso de falha
- **Sistema de resfriamento** sempre ativo

### 📡 Comunicação
- **Protocolo JSON** via Serial (115200 baud)
- **Heartbeat** para verificação de conexão
- **Comandos em tempo real** do simulador web
- **Telemetria completa** de todos os sensores

## 🔧 Hardware Necessário

### Arduino
- **Arduino Mega 2560** (recomendado) ou similar
- Múltiplos pinos PWM e analógicos necessários

### Sensores de Temperatura
- 6x **Termopares tipo K** com amplificadores MAX6675/MAX31855
- 6x **Sensores LM35** para temperatura das bobinas
- 1x **Sensor LM35** para temperatura ambiente
- 1x **Sensor LM35** para temperatura da água

### Sensores Elétricos
- 3x **Sensores de corrente ACS712-30A**
- 1x **Divisor de tensão** para 240V → 5V
- Resistores de precisão para calibração

### Sistema de Potência
- 6x **Drivers PWM de alta potência** para controle dos indutores
- 6x **Bobinas de indução** (6-10 espiras de cobre esmaltado)
- **Relé de segurança** para desligamento geral
- **Fonte de alimentação** adequada para a potência total

### Sistema de Resfriamento
- 2x **Ventiladores** 12V para resfriamento geral
- 1x **Bomba d'água** 12V para resfriamento das bobinas
- **Radiador** e **reservatório** de água
- Sensor de fluxo de água (opcional)

### Segurança
- **Botão de emergência** (normalmente fechado)
- **Buzzer** para alarmes sonoros
- **LED indicador** de status de segurança
- **Fusíveis** e **disjuntores** adequados

## ⚙️ Configuração dos Materiais

### Aço Inoxidável
- **Temperatura**: 1450°C
- **Potência**: 15kW
- **Frequência**: 25kHz
- **Corrente máx**: 85A

### Alumínio
- **Temperatura**: 660°C
- **Potência**: 8kW
- **Frequência**: 50kHz
- **Corrente máx**: 60A

### Vidro
- **Temperatura**: 1400°C
- **Potência**: 12kW
- **Frequência**: 15kHz
- **Corrente máx**: 70A

### Bronze
- **Temperatura**: 950°C
- **Potência**: 10kW
- **Frequência**: 30kHz
- **Corrente máx**: 65A

### Cobre
- **Temperatura**: 1085°C
- **Potência**: 12kW
- **Frequência**: 40kHz
- **Corrente máx**: 75A

### Resina Colorida
- **Temperatura**: 200°C
- **Potência**: 2kW
- **Frequência**: 100kHz
- **Corrente máx**: 15A

## 🔌 Pinagem

### Bicos de Indução
| Bico | Material | PWM | Freq | Enable | Temp | Coil |
|------|----------|-----|------|--------|------|------|
| A | Aço | 3 | 4 | 5 | A0 | A6 |
| B | Alumínio | 6 | 7 | 8 | A1 | A7 |
| C | Vidro | 9 | 10 | 11 | A2 | A8 |
| D | Resina | 12 | 13 | 22 | A3 | A9 |
| E | Bronze | 23 | 24 | 25 | A4 | A10 |
| F | Cobre | 26 | 27 | 28 | A5 | A11 |

### Sensores Elétricos
- **Voltagem**: A12
- **Corrente A**: A13
- **Corrente B**: A14
- **Corrente C**: A15
- **Temp. Água**: A16

### Segurança e Controle
- **Parada Emergência**: Pino 2 (INT0)
- **Relé Segurança**: Pino 29
- **Buzzer Alarme**: Pino 30
- **LED Segurança**: Pino 31

### Sistema de Resfriamento
- **Ventilador 1**: Pino 32
- **Ventilador 2**: Pino 33
- **Bomba d'Água**: Pino 34
- **Fluxo Água**: Pino 35

## 📊 Protocolo de Comunicação

### Comandos JSON (PC → Arduino)
```json
{
  "command": "enable_nozzle",
  "nozzle_id": 0,
  "material": "steel"
}
```

```json
{
  "command": "start_heating",
  "nozzle_id": 0
}
```

```json
{
  "command": "set_temperature",
  "nozzle_id": 0,
  "temperature": 1450
}
```

### Respostas JSON (Arduino → PC)
```json
{
  "type": "response",
  "command": "enable_nozzle",
  "success": true,
  "message": "Bico habilitado",
  "timestamp": 12345
}
```

### Status em Tempo Real
```json
{
  "type": "status_update",
  "timestamp": 12345,
  "nozzles": [
    {
      "id": 0,
      "temperature": 1450.5,
      "target_temp": 1450,
      "current": 82.3,
      "power": 14500,
      "enabled": true
    }
  ],
  "safety": {
    "emergency_stop": false,
    "alert_level": 0
  }
}
```

### Alertas Críticos
```json
{
  "type": "alert",
  "alert_type": "critical",
  "message": "Temperatura bobina muito alta",
  "source": "nozzle_0",
  "priority": "high",
  "timestamp": 12345
}
```

## ⚠️ Segurança

### Limites Críticos
- **Temperatura máx bobina**: 150°C
- **Tensão máx sistema**: 264V (240V + 10%)
- **Corrente total máx**: 300A
- **Potência total máx**: 50kW

### Procedimentos de Emergência
1. **Parada de emergência** corta toda alimentação
2. **Sistema de resfriamento** permanece ativo
3. **Alarme sonoro e visual** são ativados
4. **Relatório** é enviado via comunicação serial

### Monitoramento Contínuo
- Verificação de segurança a cada **1 segundo**
- Leitura de sensores a **100Hz**
- Heartbeat de comunicação a cada **1 segundo**
- Diagnósticos completos a cada **30 segundos**

## 🚀 Instalação

### 1. Bibliotecas Necessárias
```cpp
#include <PID_v1.h>        // Controle PID
#include <ArduinoJson.h>   // Comunicação JSON
```

### 2. Upload do Código
1. Conectar Arduino Mega via USB
2. Configurar IDE Arduino para board correto
3. Instalar bibliotecas necessárias
4. Compilar e fazer upload do `main.ino`

### 3. Teste Inicial
1. Abrir Serial Monitor (115200 baud)
2. Verificar mensagem de inicialização
3. Testar comando de ping: `{"command":"ping"}`
4. Verificar resposta: `{"type":"response","command":"pong"}`

## 🔧 Calibração

### Sensores de Temperatura
```cpp
// Executar com temperatura ambiente conhecida
sensorManager.setTemperatureOffset(0, calibrationValue);
```

### Sensores de Corrente
```cpp
// Executar sem carga (corrente deve ser zero)
sensorManager.setCurrentOffset(0, -measuredOffset);
```

### PID Controllers
```cpp
// Ajustar para cada material
// Kp: ganho proporcional
// Ki: ganho integral  
// Kd: ganho derivativo
```

## 📈 Expansões Futuras

- **Interface LCD** para controle local
- **Cartão SD** para log de dados
- **Conexão WiFi** para controle remoto
- **Sensores de campo magnético** Hall effect
- **Controle de movimento** XYZ integrado
- **Detecção automática** de materiais

## 🛠️ Solução de Problemas

### Sensor não detectado
- Verificar conexões
- Testar continuidade dos cabos
- Verificar tensão de alimentação

### Temperatura incorreta
- Calibrar sensor
- Verificar junção fria do termopar
- Conferir tabela de conversão

### Corrente instável
- Verificar isolação dos cabos
- Calibrar sensor de corrente
- Filtrar ruído elétrico

### Comunicação falha
- Verificar baudrate (115200)
- Testar cabo USB
- Reiniciar sistema

---

## 📝 Changelog

### v1.0.0 - Sistema Inicial
- ✅ Controle de 6 bicos de indução
- ✅ Sistema de sensores completo  
- ✅ Comunicação JSON bidireceional
- ✅ Sistema de segurança robusto
- ✅ Calibração automática
- ✅ Monitoramento em tempo real

---

**🔥 Sistema pronto para controlar impressora 3D multimateriais com segurança industrial!** 🚀
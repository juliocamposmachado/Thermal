# 🔥 Thermal - Impressora 3D Multimateriais

**Sistema avançado de simulação e controle para impressora 3D com aquecimento por indução multimateriais**

[![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Arduino](https://img.shields.io/badge/Arduino-Mega_2560-00979D?logo=arduino)](https://www.arduino.cc/)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Build Status](https://img.shields.io/badge/Build-Passing-brightgreen)](https://thermal-3d-printer.vercel.app)
[![Deploy](https://img.shields.io/badge/Deploy-Live-brightgreen)](https://thermal-3d-printer.vercel.app)

## 🚀 Demo Online

**🌐 [Ver Demo ao Vivo](https://thermal-3d-printer.vercel.app)**

> ✨ **Site atualizado e funcionando perfeitamente!**

![Thermal 3D Printer Simulator](https://github.com/juliocamposmachado/Thermal/raw/main/docs/preview.png)

## 📋 Sobre o Projeto

O **Thermal** é um projeto inovador que combina:

- 🖥️ **Simulador Web** interativo em Next.js
- ⚡ **Controle Arduino** para hardware real
- 🔥 **Aquecimento por Indução** multimateriais
- 🌡️ **Monitoramento térmico** em tempo real
- 🛡️ **Sistema de segurança** industrial

### 🎯 Materiais Suportados

| Material | Temperatura | Potência | Frequência |
|----------|-------------|----------|------------|
| 🔩 **Aço Inox** | 1450°C | 15kW | 25kHz |
| 🪙 **Alumínio** | 660°C | 8kW | 50kHz |
| 🪟 **Vidro** | 1400°C | 12kW | 15kHz |
| 🥉 **Bronze** | 950°C | 10kW | 30kHz |
| 🟠 **Cobre** | 1085°C | 12kW | 40kHz |
| 🎨 **Resina** | 200°C | 2kW | 100kHz |

## 🏗️ Estrutura do Projeto

```
Thermal/
├── 🌐 src/                    # Simulador Web Next.js
│   ├── app/                   # Páginas e layouts
│   ├── components/            # Componentes React
│   ├── data/                  # Dados dos materiais
│   └── types/                 # Tipos TypeScript
├── ⚡ arduino/                # Firmware Arduino
│   ├── main.ino              # Código principal
│   ├── config.h              # Configurações
│   ├── induction_control.h    # Controle de indução
│   ├── communication.h        # Comunicação serial
│   ├── sensors.h              # Sistema de sensores
│   └── README.md              # Doc do Arduino
├── 📁 public/                 # Assets estáticos
├── 📄 package.json           # Dependências Node.js
└── 📖 README.md              # Este arquivo
```

## 🚀 Começando

### 📋 Pré-requisitos

- **Node.js** 18+ e **npm/yarn**
- **Arduino IDE** (para o firmware)
- **Git** para versionamento

### 💻 Instalação Local

```bash
# 1. Clone o repositório
git clone https://github.com/juliocamposmachado/Thermal.git
cd Thermal

# 2. Instale as dependências
npm install
# ou
yarn install

# 3. Execute o servidor de desenvolvimento
npm run dev
# ou
yarn dev

# 4. Abra no navegador
http://localhost:3000
```

### ⚡ Arduino Setup

1. **Instale as bibliotecas necessárias:**
   - `PID_v1.h` - Controle PID
   - `ArduinoJson.h` - Comunicação JSON

2. **Configure o hardware:**
   - Arduino Mega 2560
   - Termopares tipo K
   - Sensores de corrente ACS712
   - Drivers PWM de potência

3. **Upload do firmware:**
   ```cpp
   // Abra arduino/main.ino no Arduino IDE
   // Configure a placa: Arduino Mega 2560
   // Faça o upload
   ```

4. **Teste a comunicação:**
   - Abra o Serial Monitor (115200 baud)
   - Envie: `{"command":"ping"}`
   - Resposta: `{"type":"response","command":"pong"}`

## 🌟 Funcionalidades

### 🖥️ Simulador Web

- ✅ **Interface interativa** com seleção de materiais
- ✅ **Relógios térmicos** em tempo real
- ✅ **Monitoramento elétrico** (voltagem, corrente, potência)
- ✅ **Controle magnético** com visualizações
- ✅ **Sistema de alertas** de segurança
- ✅ **Animações fluidas** com Framer Motion
- ✅ **Responsivo** para desktop e mobile

### ⚡ Hardware Arduino

- ✅ **6 bicos de indução** independentes
- ✅ **Controle PID** de temperatura
- ✅ **Sensores de temperatura** (termopares K + LM35)
- ✅ **Monitoramento elétrico** em tempo real
- ✅ **Sistema de segurança** com parada de emergência
- ✅ **Comunicação JSON** bidireceional
- ✅ **Sistema de resfriamento** automático

## 🔧 Tecnologias

### Frontend
- **Next.js 15** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Estilização
- **Framer Motion** - Animações
- **Recharts** - Gráficos e visualizações
- **Lucide React** - Ícones

### Hardware
- **Arduino Mega 2560** - Microcontrolador
- **Termopares tipo K** - Sensores de temperatura
- **ACS712** - Sensores de corrente
- **MAX6675** - Amplificadores de termopar
- **PWM Drivers** - Controle de potência

## 🛡️ Segurança

### ⚠️ Recursos de Segurança

- **Parada de emergência** física
- **Monitoramento contínuo** de limites
- **Alarmes visuais e sonoros**
- **Desligamento automático** por falha
- **Sistema de resfriamento** sempre ativo
- **Isolamento elétrico** adequado

### 📊 Limites de Segurança

- **Temperatura máx bobina:** 150°C
- **Tensão máx sistema:** 264V
- **Corrente total máx:** 300A
- **Potência total máx:** 50kW

## 🚀 Deploy

### 🌐 Status Atual do Deploy

- ✅ **Produção:** [https://thermal-3d-printer.vercel.app](https://thermal-3d-printer.vercel.app)
- ✅ **Build:** Funcionando perfeitamente
- ✅ **Todas as funcionalidades:** Operacionais
- ✅ **Performance:** Otimizada com SSG

### 🔧 Vercel CLI (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/juliocamposmachado/Thermal)

```bash
# 1. Clone e instale dependências
git clone https://github.com/juliocamposmachado/Thermal.git
cd Thermal
npm install

# 2. Instale a CLI do Vercel
npm i -g vercel

# 3. Faça login
vercel login

# 4. Deploy para produção
vercel --prod

# 5. Configure alias (opcional)
vercel alias [deployment-url] seu-dominio.vercel.app
```

### 📝 Correções Aplicadas

- ✅ **Sintaxe matemática:** Corrigido π → Math.PI
- ✅ **Tipos TypeScript:** Ajustados para compatibilidade
- ✅ **Configuração Vercel:** Otimizada e simplificada
- ✅ **Build process:** 100% funcional

### 🌐 Outras Plataformas

- **Netlify:** Conecte o repositório GitHub
- **Railway:** `railway login && railway deploy`
- **Render:** Conecte via dashboard
- **Docker:** `docker build -t thermal . && docker run -p 3000:3000 thermal`

## 📡 API Arduino

### Comandos JSON

```json
// Habilitar bico
{
  "command": "enable_nozzle",
  "nozzle_id": 0,
  "material": "steel"
}

// Iniciar aquecimento
{
  "command": "start_heating",
  "nozzle_id": 0
}

// Definir temperatura
{
  "command": "set_temperature",
  "nozzle_id": 0,
  "temperature": 1450
}
```

### Respostas

```json
// Status em tempo real
{
  "type": "status_update",
  "nozzles": [{
    "id": 0,
    "temperature": 1450.5,
    "target_temp": 1450,
    "current": 82.3,
    "power": 14500,
    "enabled": true
  }],
  "safety": {
    "emergency_stop": false,
    "alert_level": 0
  }
}
```

## 🤝 Contribuindo

1. **Fork** o projeto
2. **Crie** uma branch: `git checkout -b feature/nova-funcionalidade`
3. **Commit** suas mudanças: `git commit -m 'Adiciona nova funcionalidade'`
4. **Push** para a branch: `git push origin feature/nova-funcionalidade`
5. **Abra** um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Julio Campos Machado**
- GitHub: [@juliocamposmachado](https://github.com/juliocamposmachado)
- Email: julio@example.com

## 🙏 Agradecimentos

- **Next.js** pela excelente framework
- **Vercel** pela plataforma de deploy
- **Arduino** pela plataforma de hardware
- **Comunidade open source** pelo apoio

---

**🔥 Transformando ideias em realidade com tecnologia de ponta!** ⚡

*Developed with ❤️ by Julio Campos Machado*
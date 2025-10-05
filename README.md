# 🔥 MetaForge Thermal - Impressora 3D Multimateriais

**Sistema completo: Simulador web interativo + Website de investimento + Controle Arduino com aquecimento por indução**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Arduino](https://img.shields.io/badge/Arduino-Mega_2560-00979D?logo=arduino)](https://www.arduino.cc/)
[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Deploy](https://img.shields.io/badge/Deploy-Live-brightgreen)](https://thermal-3d-printer.vercel.app)

## 🚀 Demo Online

**🌐 [Website de Investimento](https://thermal-3d-printer.vercel.app)**
**🖨️ [Simulador Interativo](https://thermal-3d-printer.vercel.app/#simulation)**

> ✨ **Novo simulador 3D integrado com website de campanha de investimento!**

## 📋 Sobre o Projeto MetaForge

O **MetaForge Thermal** combina duas experiências:

### 🌐 Website de Campanha de Investimento
- 💼 **Landing Page** profissional para captação de recursos
- 📊 **Apresentação técnica** detalhada da tecnologia
- 💰 **Formulário de investimento** com validação completa
- 📱 **Design responsivo** e moderno com animações

### 🖨️ Simulador 3D Interativo
- 🎮 **Simulação em tempo real** do processo de impressão
- 🌡️ **Monitoramento térmico** dos 4 nozzles independentes
- 📈 **Controles funcionais** (Iniciar, Pausar, Parar)
- 🔄 **4 modelos pré-configurados** para demonstração

### ⚡ Integração com Hardware Arduino
- 🔩 **Controle real** via Arduino Mega 2560
- 🔥 **Aquecimento por indução** multimateriais
- 🛡️ **Sistema de segurança** industrial

## 🎯 Materiais Suportados

| Material | Temperatura | Nozzle | Aplicação |
|----------|-------------|--------|----------|
| 🔩 **Aço Inox** | 1050°C | Nozzle A | Estruturas resistentes |
| 🪙 **Alumínio** | 660°C | Nozzle B | Componentes leves |
| 🎨 **Resina** | 180°C | Nozzle C | Detalhes e acabamento |
| 🪟 **Vidro** | 1700°C | Nozzle D | Transparência e estética |

## 🏗️ Estrutura do Projeto

```
metaforge-website/
├── index.html                 # Página principal + Simulador
├── assets/
│   ├── css/
│   │   └── style.css         # Estilos modernos responsivos
│   └── js/
│       └── script.js         # Interações + Simulador 3D
├── vercel.json               # Configuração de deploy
├── robots.txt                # SEO
└── README.md                 # Este arquivo
```

## 🌟 Funcionalidades do Website

### 🎬 Splash Screen Animado
- Logo MetaForge com animação hexagonal
- Barra de progresso com efeito de carregamento
- Transição suave para o conteúdo principal

### 📑 Seções da Página
1. **Hero Section** - Apresentação impactante com estatísticas animadas
2. **Tecnologia** - Cards com recursos principais da impressora
3. **Especificações** - Detalhes técnicos com visualização hexagonal
4. **🆕 Simulação** - Simulador 3D interativo em tempo real
5. **Investimento** - Formulário de manifestação de interesse
6. **Contato** - Informações de contato da equipe

### 🎮 Simulador 3D - NOVA FUNCIONALIDADE!

#### 📋 Modelos Disponíveis
- **Cubo Multimaterial** - Demonstração básica (50 layers, 2min)
- **Engrenagem Metálica** - Peça funcional (80 layers, 3min)
- **Vaso de Vidro** - Arte decorativa (120 layers, 5min)
- **Protótipo Industrial** - Projeto complexo (200 layers, 8min)

#### 🌡️ Monitoramento Térmico
- **4 Nozzles independentes** com temperaturas realistas
- **Estados visuais**: 🔴 Parado / 🟡 Aquecendo / 🟢 Pronto
- **Aquecimento/Resfriamento** automático baseado no material

#### 🎛️ Controles Interativos
- **▶️ Iniciar** - Inicia o processo de impressão
- **⏸️ Pausar/Retomar** - Controle de pausa com estado visual
- **⏹️ Parar** - Interrompe e reseta a simulação

#### 📊 Visualizações em Tempo Real
- **Barra de progresso** com percentual
- **Contador de camadas** (atual/total)
- **Tempo decorrido/restante**
- **Velocidade de impressão** dinâmica
- **Material ativo** com alternância automática
- **Câmara 3D** com visualização das camadas sendo construídas

## 🛠️ Como Usar

### 1. 🌐 Para o Website
```bash
# Abrir localmente
npx http-server -p 8000 -o

# Ou simplesmente
start index.html  # Windows
open index.html   # macOS
xdg-open index.html  # Linux
```

### 2. 🎮 Para o Simulador
1. Acesse a seção "Simulação" na página
2. Selecione um modelo no dropdown
3. Clique em "▶️ Iniciar" para começar
4. Observe o monitoramento térmico em tempo real
5. Use "⏸️ Pausar" ou "⏹️ Parar" conforme necessário

### 3. 🚀 Deploy Online
```bash
# Vercel (recomendado)
vercel --prod

# Ou conecte diretamente:
# GitHub Pages, Netlify, Render, Railway
```

## 💰 Informações de Investimento

### 💸 Valores Solicitados
- **Investimento Inicial**: $15k - $25k
- **Desenvolvimento**: 3-6 meses
- **Preço de Venda**: $3k - $5k por unidade
- **Custo Inicial do Protótipo**: ~$587

### 🎯 Mercados de Aplicação
- 🏭 **Prototipagem Industrial** - Engenharia mecânica, automação
- 🔬 **Laboratórios de Pesquisa** - Materiais avançados, composites
- 🚀 **Startups de Hardware** - Integração de eletrônicos e mecânicos
- 🎨 **Designers e Artistas** - Objetos customizados em múltiplos materiais

## 📡 Arduino Integration (Sistema Atual)

### 🔧 Hardware
- **Arduino Mega 2560** - Microcontrolador principal
- **6 bicos de indução** independentes
- **Termopares tipo K** - Sensores de temperatura
- **ACS712** - Sensores de corrente
- **Sistema PID** - Controle preciso de temperatura

### 📨 API JSON
```json
// Comando de habilitação
{
  "command": "enable_nozzle",
  "nozzle_id": 0,
  "material": "steel"
}

// Resposta de status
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

## 🎨 Características Técnicas

### 💻 Website
- **HTML5 Semântico** - Estrutura otimizada para SEO
- **CSS3 Moderno** - Variáveis CSS, Grid, Flexbox
- **JavaScript ES6+** - Classes, Async/Await, Modules
- **Responsivo Mobile-First** - Design adaptativo
- **Performance Otimizada** - Carregamento rápido

### 🎮 Simulador
- **Orientação a Objetos** - Classe MetaForgeSimulator
- **RequestAnimationFrame** - Animações suaves 60fps
- **Estado Reativo** - Updates em tempo real
- **Sistema de Eventos** - Interações intuitivas

### 🎨 Paleta de Cores
```css
--primary-color: #7b68ee    /* Azul-violeta */
--secondary-color: #00d4ff  /* Ciano */
--accent-color: #ff6b6b     /* Coral */
--dark-bg: #0a0a0a         /* Preto profundo */
--text-primary: #ffffff     /* Branco */
--text-secondary: #b0b0b0   /* Cinza claro */
```

## 🛡️ Segurança

### ⚠️ Sistema de Segurança Industrial
- **Parada de emergência** física
- **Monitoramento contínuo** de limites térmicos
- **Alarmes visuais** e notificações
- **Desligamento automático** por falha
- **Sistema de resfriamento** sempre ativo

### 📊 Limites Operacionais
- **Temperatura máxima:** 1700°C (vidro)
- **Potência total:** até 50kW
- **Corrente máxima:** 300A
- **Área de impressão:** 50x50x50cm

## 📱 Compatibilidade

### ✅ Navegadores Suportados
- Chrome 80+, Firefox 75+, Safari 13+, Edge 80+

### 📏 Dispositivos
- 💻 Desktop (1920px+), Laptop (1024px+)
- 📱 Tablet (768px+), Mobile (320px+)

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
- Email: juliocamposmachado@gmail.com
- WhatsApp: +55 11 97060-3441
- Empresa: [Like Look Solutions](https://likelook.wixsite.com/solutions)

---

## 📈 Changelog Recente

### v2.0.0 - Nova Versão com Simulador Integrado
- ✅ **Simulador 3D completo** com 4 modelos pré-configurados
- ✅ **Monitoramento térmico** em tempo real dos 4 nozzles
- ✅ **Sistema de controles** (Start/Pause/Stop) totalmente funcional
- ✅ **Visualização da câmara** de impressão com progresso das camadas
- ✅ **Interface moderna** integrada ao website de investimento
- ✅ **Responsividade** completa para mobile e desktop

### v1.0.0 - Sistema Arduino Original
- ✅ **Controle Arduino** com 6 bicos de indução
- ✅ **API JSON** para comunicação
- ✅ **Sistema de segurança** industrial
- ✅ **Monitoramento PID** de temperatura

---

**🔥 MetaForge - Revolucionando a impressão 3D multimateriais com tecnologia de ponta!** ⚡

*Desenvolvido com ❤️ por Like Look Solutions*

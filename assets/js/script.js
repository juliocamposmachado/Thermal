// MetaForge Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Splash Screen Management
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');
    
    // Show splash screen for 4.5 seconds
    setTimeout(() => {
        splashScreen.classList.add('hidden');
        mainContent.classList.add('visible');
    }, 4500);

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Counter Animation for Hero Stats
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16); // 60fps
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate counters when hero section is visible
                if (entry.target.classList.contains('hero')) {
                    const counters = entry.target.querySelectorAll('.stat-number');
                    counters.forEach(counter => {
                        const target = parseInt(counter.getAttribute('data-target'));
                        animateCounter(counter, target);
                    });
                }
                
                // Animate feature cards with stagger effect
                if (entry.target.classList.contains('features-grid')) {
                    const cards = entry.target.querySelectorAll('.feature-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 200);
                    });
                }

                // Animate specifications with delay
                if (entry.target.classList.contains('specs-content')) {
                    const details = entry.target.querySelectorAll('.spec-category');
                    details.forEach((detail, index) => {
                        setTimeout(() => {
                            detail.style.opacity = '1';
                            detail.style.transform = 'translateX(0)';
                        }, index * 300);
                    });
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    document.querySelectorAll('.hero, .features-grid, .specs-content, .investment-content').forEach(el => {
        observer.observe(el);
    });

    // Initialize scroll animations for cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    document.querySelectorAll('.spec-category').forEach(category => {
        category.style.opacity = '0';
        category.style.transform = 'translateX(-30px)';
        category.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        }
    });

    // Form handling
    const investorForm = document.querySelector('.investor-form');
    if (investorForm) {
        investorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formValues = {};
            
            // Convert FormData to object
            for (let [key, value] of formData.entries()) {
                formValues[key] = value;
            }
            
            // Simulate form submission
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Enviando...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                submitButton.textContent = '✓ Interesse Registrado!';
                submitButton.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                    submitButton.style.background = '';
                    this.reset();
                }, 3000);
                
                // Show success message
                showNotification('Obrigado pelo interesse! Entraremos em contato em breve.', 'success');
                
            }, 2000);
        });
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 350px;
        `;
        
        notification.querySelector('.notification-content').style.cssText = `
            display: flex;
            align-items: center;
            gap: 0.5rem;
        `;
        
        notification.querySelector('.notification-close').style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            margin-left: auto;
            padding: 0;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // Hexagon rotation speed control based on scroll
    window.addEventListener('scroll', () => {
        const hexStructure = document.querySelector('.hexagon-structure');
        if (hexStructure) {
            const rect = hexStructure.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
                const layers = hexStructure.querySelectorAll('.hex-layer');
                
                layers.forEach((layer, index) => {
                    const speed = 1 + scrollPercent * 2;
                    layer.style.animationDuration = `${20 - (index * 5)}s`;
                    layer.style.animationPlayState = 'running';
                });
            }
        }
    });

    // Printer SVG animation on scroll
    const printerSvg = document.querySelector('.printer-svg');
    if (printerSvg) {
        window.addEventListener('scroll', () => {
            const rect = printerSvg.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
                
                // Animate the printer elements
                const extrusionPoints = printerSvg.querySelectorAll('circle[r="3"]');
                extrusionPoints.forEach((point, index) => {
                    const pulse = Math.sin(Date.now() * 0.003 + index * 1.5) * 0.5 + 0.5;
                    point.style.opacity = 0.5 + pulse * 0.5;
                    point.style.transform = `scale(${0.8 + pulse * 0.4})`;
                });
            }
        });
    }

    // Parallax effect for hero background elements
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero && scrolled < hero.offsetHeight) {
            const parallaxElements = hero.querySelectorAll('.hero-visual');
            parallaxElements.forEach(el => {
                const speed = 0.5;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }
    });

    // Loading progress animation
    const loadingProgress = document.querySelector('.loading-progress');
    if (loadingProgress) {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
            }
            loadingProgress.style.width = `${progress}%`;
        }, 200);
    }

    // Mobile menu toggle (for future implementation)
    const createMobileMenu = () => {
        const navbar = document.querySelector('.navbar');
        const navMenu = document.querySelector('.nav-menu');
        
        if (window.innerWidth <= 768 && !document.querySelector('.mobile-menu-toggle')) {
            const mobileToggle = document.createElement('button');
            mobileToggle.className = 'mobile-menu-toggle';
            mobileToggle.innerHTML = '☰';
            mobileToggle.style.cssText = `
                display: block;
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0.5rem;
            `;
            
            navbar.querySelector('.nav-container').appendChild(mobileToggle);
            
            mobileToggle.addEventListener('click', () => {
                navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.right = '0';
                navMenu.style.background = 'rgba(10, 10, 10, 0.98)';
                navMenu.style.flexDirection = 'column';
                navMenu.style.padding = '1rem';
            });
        }
    };

    // Responsive menu handling
    window.addEventListener('resize', createMobileMenu);
    createMobileMenu();

    // Enhanced form validation
    const validateForm = (form) => {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            const value = field.value.trim();
            const fieldContainer = field.closest('.form-group');
            
            // Remove previous error
            const existingError = fieldContainer.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }
            
            field.style.borderColor = '';
            
            if (!value) {
                isValid = false;
                field.style.borderColor = '#ef4444';
                
                const errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.textContent = 'Este campo é obrigatório';
                errorMsg.style.cssText = `
                    color: #ef4444;
                    font-size: 0.8rem;
                    margin-top: 0.3rem;
                `;
                fieldContainer.appendChild(errorMsg);
            } else if (field.type === 'email' && !isValidEmail(value)) {
                isValid = false;
                field.style.borderColor = '#ef4444';
                
                const errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.textContent = 'Email inválido';
                errorMsg.style.cssText = `
                    color: #ef4444;
                    font-size: 0.8rem;
                    margin-top: 0.3rem;
                `;
                fieldContainer.appendChild(errorMsg);
            }
        });
        
        return isValid;
    };

    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Apply validation to form
    if (investorForm) {
        investorForm.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
                showNotification('Por favor, corrija os campos em vermelho.', 'error');
                return;
            }
        });

        // Real-time validation
        investorForm.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('blur', () => {
                validateForm(investorForm);
            });
        });
    }

    // Console greeting
    console.log('%c🚀 MetaForge Website Loaded!', 'color: #00d4ff; font-size: 18px; font-weight: bold;');
    console.log('%cRevolucionando a impressão 3D multimateriais', 'color: #7b68ee; font-size: 14px;');
});

// Utility functions
const utils = {
    // Throttle function for performance
    throttle: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Debounce function
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Check if element is in viewport
    isInViewport: (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
};

// Performance optimization
window.addEventListener('scroll', utils.throttle(() => {
    // Throttled scroll events
}, 16)); // ~60fps

// Error handling
window.addEventListener('error', (e) => {
    console.error('MetaForge Website Error:', e.error);
});

// Service worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Placeholder for future service worker
        console.log('Service Worker support detected');
    });
}

// 3D Printer Simulation System
class MetaForgeSimulator {
    constructor() {
        this.isRunning = false;
        this.isPaused = false;
        this.currentModel = null;
        this.progress = 0;
        this.startTime = null;
        this.elapsedTime = 0;
        this.currentLayer = 0;
        this.totalLayers = 0;
        this.animationId = null;
        this.temperatures = {
            a: 25,
            b: 25,
            c: 25,
            d: 25
        };
        this.targetTemperatures = {
            a: 1050, // Aço Inox
            b: 660,  // Alumínio
            c: 180,  // Resina
            d: 1700  // Vidro
        };
        
        this.models = {
            cube: {
                name: 'Cubo Multimaterial',
                layers: 50,
                duration: 120, // seconds
                materials: ['a', 'b', 'c', 'd'],
                speed: 45
            },
            gear: {
                name: 'Engrenagem Metálica',
                layers: 80,
                duration: 180,
                materials: ['a', 'b'],
                speed: 35
            },
            vase: {
                name: 'Vaso de Vidro',
                layers: 120,
                duration: 300,
                materials: ['d', 'c'],
                speed: 25
            },
            prototype: {
                name: 'Protótipo Industrial',
                layers: 200,
                duration: 480,
                materials: ['a', 'b', 'c', 'd'],
                speed: 55
            }
        };
        
        this.initializeElements();
        this.bindEvents();
    }
    
    initializeElements() {
        this.elements = {
            modelSelect: document.getElementById('model-select'),
            startBtn: document.getElementById('start-btn'),
            pauseBtn: document.getElementById('pause-btn'),
            stopBtn: document.getElementById('stop-btn'),
            progressFill: document.getElementById('progress-fill'),
            progressPercent: document.getElementById('progress-percent'),
            timeRemaining: document.getElementById('time-remaining'),
            currentLayer: document.getElementById('current-layer'),
            printSpeed: document.getElementById('print-speed'),
            activeMaterial: document.getElementById('active-material'),
            elapsedTime: document.getElementById('elapsed-time'),
            printLayers: document.getElementById('print-layers'),
            tempElements: {
                a: document.getElementById('temp-a'),
                b: document.getElementById('temp-b'),
                c: document.getElementById('temp-c'),
                d: document.getElementById('temp-d')
            },
            statusElements: {
                a: document.getElementById('status-a'),
                b: document.getElementById('status-b'),
                c: document.getElementById('status-c'),
                d: document.getElementById('status-d')
            },
            nozzleVisuals: {
                a: document.getElementById('nozzle-a'),
                b: document.getElementById('nozzle-b'),
                c: document.getElementById('nozzle-c'),
                d: document.getElementById('nozzle-d')
            }
        };
    }
    
    bindEvents() {
        if (this.elements.startBtn) {
            this.elements.startBtn.addEventListener('click', () => this.start());
        }
        if (this.elements.pauseBtn) {
            this.elements.pauseBtn.addEventListener('click', () => this.pause());
        }
        if (this.elements.stopBtn) {
            this.elements.stopBtn.addEventListener('click', () => this.stop());
        }
        if (this.elements.modelSelect) {
            this.elements.modelSelect.addEventListener('change', (e) => this.selectModel(e.target.value));
        }
    }
    
    selectModel(modelKey) {
        this.currentModel = modelKey ? this.models[modelKey] : null;
        this.reset();
        
        if (this.currentModel) {
            this.totalLayers = this.currentModel.layers;
            this.elements.currentLayer.textContent = `0/${this.totalLayers}`;
            this.elements.printSpeed.textContent = `${this.currentModel.speed} mm/s`;
            
            // Enable start button
            this.elements.startBtn.disabled = false;
        } else {
            this.elements.startBtn.disabled = true;
        }
    }
    
    start() {
        if (!this.currentModel) {
            showNotification('Selecione um modelo primeiro!', 'error');
            return;
        }
        
        this.isRunning = true;
        this.isPaused = false;
        this.startTime = Date.now() - this.elapsedTime;
        
        // Update button states
        this.elements.startBtn.disabled = true;
        this.elements.pauseBtn.disabled = false;
        this.elements.stopBtn.disabled = false;
        
        // Start heating nozzles
        this.heatNozzles();
        
        // Start animation loop
        this.animate();
        
        showNotification(`Iniciando impressão: ${this.currentModel.name}`, 'success');
    }
    
    pause() {
        this.isPaused = !this.isPaused;
        
        if (this.isPaused) {
            this.elements.pauseBtn.innerHTML = '▶ Retomar';
            this.elements.pauseBtn.className = 'btn-success';
        } else {
            this.elements.pauseBtn.innerHTML = '⏸ Pausar';
            this.elements.pauseBtn.className = 'btn-warning';
            this.startTime = Date.now() - this.elapsedTime;
        }
    }
    
    stop() {
        this.isRunning = false;
        this.isPaused = false;
        
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        this.reset();
        
        // Cool down nozzles
        this.coolNozzles();
        
        showNotification('Impressão interrompida', 'info');
    }
    
    reset() {
        this.progress = 0;
        this.currentLayer = 0;
        this.elapsedTime = 0;
        
        // Update UI
        this.elements.progressFill.style.width = '0%';
        this.elements.progressPercent.textContent = '0%';
        this.elements.timeRemaining.textContent = '--:--';
        this.elements.elapsedTime.textContent = '00:00:00';
        this.elements.activeMaterial.textContent = 'Nenhum';
        this.elements.printLayers.style.height = '0%';
        
        if (this.currentModel) {
            this.elements.currentLayer.textContent = `0/${this.totalLayers}`;
            this.elements.printSpeed.textContent = `${this.currentModel.speed} mm/s`;
        } else {
            this.elements.currentLayer.textContent = '0/0';
            this.elements.printSpeed.textContent = '0 mm/s';
        }
        
        // Reset button states
        this.elements.startBtn.disabled = !this.currentModel;
        this.elements.pauseBtn.disabled = true;
        this.elements.stopBtn.disabled = true;
        this.elements.pauseBtn.innerHTML = '⏸ Pausar';
        this.elements.pauseBtn.className = 'btn-warning';
        
        // Reset nozzle visuals
        Object.values(this.elements.nozzleVisuals).forEach(nozzle => {
            if (nozzle) nozzle.classList.remove('active');
        });
    }
    
    animate() {
        if (!this.isRunning) return;
        
        if (!this.isPaused) {
            const now = Date.now();
            this.elapsedTime = now - this.startTime;
            const progressRatio = Math.min(this.elapsedTime / (this.currentModel.duration * 1000), 1);
            
            // Update progress
            this.progress = progressRatio * 100;
            this.currentLayer = Math.floor(progressRatio * this.totalLayers);
            
            // Update UI
            this.updateUI();
            
            // Update active materials
            this.updateActiveMaterial();
            
            // Check if finished
            if (progressRatio >= 1) {
                this.complete();
                return;
            }
        }
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    updateUI() {
        // Progress bar
        this.elements.progressFill.style.width = `${this.progress}%`;
        this.elements.progressPercent.textContent = `${Math.floor(this.progress)}%`;
        
        // Time
        const remainingTime = (this.currentModel.duration * 1000) - this.elapsedTime;
        this.elements.timeRemaining.textContent = this.formatTime(Math.max(0, remainingTime));
        this.elements.elapsedTime.textContent = this.formatTime(this.elapsedTime, true);
        
        // Layers
        this.elements.currentLayer.textContent = `${this.currentLayer}/${this.totalLayers}`;
        
        // Visual print layers
        const layerHeight = (this.currentLayer / this.totalLayers) * 100;
        this.elements.printLayers.style.height = `${layerHeight}%`;
    }
    
    updateActiveMaterial() {
        const progressRatio = this.progress / 100;
        const materials = this.currentModel.materials;
        const materialIndex = Math.floor(progressRatio * materials.length) % materials.length;
        const activeMaterial = materials[materialIndex];
        
        // Update active material display
        const materialNames = {
            a: 'Aço Inox',
            b: 'Alumínio',
            c: 'Resina',
            d: 'Vidro'
        };
        
        this.elements.activeMaterial.textContent = materialNames[activeMaterial] || 'Nenhum';
        
        // Update nozzle visuals
        Object.keys(this.elements.nozzleVisuals).forEach(key => {
            const nozzle = this.elements.nozzleVisuals[key];
            if (nozzle) {
                if (key === activeMaterial) {
                    nozzle.classList.add('active');
                } else {
                    nozzle.classList.remove('active');
                }
            }
        });
    }
    
    heatNozzles() {
        if (!this.currentModel) return;
        
        this.currentModel.materials.forEach(material => {
            this.heatNozzle(material);
        });
    }
    
    heatNozzle(nozzle) {
        const targetTemp = this.targetTemperatures[nozzle];
        const currentTemp = this.temperatures[nozzle];
        const heatRate = 15; // degrees per second
        
        const heatInterval = setInterval(() => {
            if (!this.isRunning) {
                clearInterval(heatInterval);
                return;
            }
            
            if (this.temperatures[nozzle] < targetTemp) {
                this.temperatures[nozzle] = Math.min(this.temperatures[nozzle] + heatRate, targetTemp);
                this.updateTemperatureDisplay(nozzle);
            } else {
                clearInterval(heatInterval);
            }
        }, 1000);
    }
    
    coolNozzles() {
        Object.keys(this.temperatures).forEach(nozzle => {
            this.coolNozzle(nozzle);
        });
    }
    
    coolNozzle(nozzle) {
        const coolRate = 25; // degrees per second
        
        const coolInterval = setInterval(() => {
            if (this.temperatures[nozzle] > 25) {
                this.temperatures[nozzle] = Math.max(this.temperatures[nozzle] - coolRate, 25);
                this.updateTemperatureDisplay(nozzle);
            } else {
                clearInterval(coolInterval);
            }
        }, 1000);
    }
    
    updateTemperatureDisplay(nozzle) {
        const temp = Math.round(this.temperatures[nozzle]);
        const tempElement = this.elements.tempElements[nozzle];
        const statusElement = this.elements.statusElements[nozzle];
        
        if (tempElement) {
            tempElement.textContent = `${temp}°C`;
        }
        
        if (statusElement) {
            if (temp < 50) {
                statusElement.innerHTML = '🔴 Parado';
            } else if (temp < this.targetTemperatures[nozzle] * 0.9) {
                statusElement.innerHTML = '🟡 Aquecendo';
            } else {
                statusElement.innerHTML = '🟢 Pronto';
            }
        }
    }
    
    complete() {
        this.isRunning = false;
        this.progress = 100;
        this.currentLayer = this.totalLayers;
        
        // Update final UI state
        this.updateUI();
        
        // Cool down nozzles
        setTimeout(() => {
            this.coolNozzles();
        }, 2000);
        
        // Reset buttons
        this.elements.startBtn.disabled = false;
        this.elements.pauseBtn.disabled = true;
        this.elements.stopBtn.disabled = true;
        
        // Remove active nozzles
        Object.values(this.elements.nozzleVisuals).forEach(nozzle => {
            if (nozzle) nozzle.classList.remove('active');
        });
        
        this.elements.activeMaterial.textContent = 'Concluído';
        
        showNotification(`🎉 Impressão concluída: ${this.currentModel.name}!`, 'success');
    }
    
    formatTime(milliseconds, includeHours = false) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        
        if (includeHours || hours > 0) {
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        } else {
            return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }
}

// Initialize simulator when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Only initialize if we're on a page with simulation elements
    if (document.getElementById('model-select')) {
        window.metaforgeSimulator = new MetaForgeSimulator();
        console.log('%c🖨️ MetaForge Simulator Initialized!', 'color: #ff6b6b; font-size: 16px; font-weight: bold;');
    }
});

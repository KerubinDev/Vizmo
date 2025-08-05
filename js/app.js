// Vizmo - Main Application
class Vizmo {
    constructor() {
        this.currentAnimation = null;
        this.animationConfig = {
            type: 'translateX',
            direction: 'normal',
            easing: 'easeInOutQuad',
            duration: 1000,
            delay: 0,
            startValue: '0',
            endValue: '100'
        };
        
        this.presets = {
            bounce: {
                type: 'translateY',
                easing: 'easeInOutElastic',
                duration: 1200,
                startValue: '0',
                endValue: '-100'
            },
            fade: {
                type: 'opacity',
                easing: 'easeInOutQuad',
                duration: 800,
                startValue: '1',
                endValue: '0'
            },
            slide: {
                type: 'translateX',
                easing: 'easeInOutCubic',
                duration: 1000,
                startValue: '0',
                endValue: '200'
            },
            scale: {
                type: 'scale',
                easing: 'easeInOutElastic',
                duration: 1000,
                startValue: '1',
                endValue: '1.5'
            },
            rotate: {
                type: 'rotate',
                easing: 'easeInOutCubic',
                duration: 1200,
                startValue: '0',
                endValue: '360'
            },
            elastic: {
                type: 'translateX',
                easing: 'easeInOutElastic',
                duration: 1500,
                startValue: '0',
                endValue: '150'
            }
        };
        
        this.customPresets = {};
        this.animationHistory = [];
        this.isPlaying = false;
        this.currentTheme = 'dark';
        this.timelineInterval = null;
        this.animationMode = 'single';
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateSliderValues();
        this.generateCode();
        this.loadCustomPresets();
        this.loadHistory();
        this.updateStatus('Pronto');
        this.initTheme();
        this.initElementSelector();
        
        // Initialize animation mode
        this.changeAnimationMode('single');
    }
    
    bindEvents() {
        // Form controls
        $('#animationType').on('change', () => {
            this.updateDefaultValues();
            this.updateConfig();
            this.toggleColorPickers();
        });
        $('#direction').on('change', () => this.updateConfig());
        $('#easing').on('change', () => this.updateConfig());
        $('#duration').on('input', () => this.updateSliderValue('duration'));
        $('#delay').on('input', () => this.updateSliderValue('delay'));
        $('#startValue').on('input', () => this.updateConfig());
        $('#endValue').on('input', () => this.updateConfig());
        
        // Color picker events
        $('#startColor').on('change', () => {
            $('#startColorText').val($('#startColor').val());
            this.updateConfig();
        });
        $('#endColor').on('change', () => {
            $('#endColorText').val($('#endColor').val());
            this.updateConfig();
        });
        $('#startColorText').on('input', () => {
            $('#startColor').val($('#startColorText').val());
            this.updateConfig();
        });
        $('#endColorText').on('input', () => {
            $('#endColor').val($('#endColorText').val());
            this.updateConfig();
        });
        
        // Action buttons
        $('#animateBtn').on('click', () => this.animate());
        $('#resetBtn').on('click', () => this.reset());
        $('#copyCodeBtn').on('click', () => this.copyCode());
        $('#savePresetBtn').on('click', () => this.savePreset());
        
        // Preset buttons
        $('.preset-btn').on('click', (e) => {
            const preset = $(e.target).data('preset');
            this.loadPreset(preset);
        });
        
        // Animation mode selector
        $('.mode-btn').on('click', (e) => {
            const mode = $(e.target).closest('.mode-btn').data('mode');
            this.changeAnimationMode(mode);
        });
        
        // Multiple elements settings
        $('#elementCount').on('input', () => {
            this.updateSliderValue('elementCount');
            if (this.animationMode === 'multiple') {
                this.setupMultipleElements();
            }
        });
        $('#staggerDelay').on('input', () => this.updateSliderValue('staggerDelay'));
        
        // Slider value updates
        $('#duration').on('input', () => this.updateConfig());
        $('#delay').on('input', () => this.updateConfig());
        
        // Advanced keyboard shortcuts
        $(document).on('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'Enter':
                        e.preventDefault();
                        this.animate();
                        break;
                    case 'r':
                        e.preventDefault();
                        this.reset();
                        break;
                    case 's':
                        e.preventDefault();
                        this.savePreset();
                        break;
                }
            } else if (e.key === ' ') {
                e.preventDefault();
                this.togglePlayPause();
            }
        });
        
        // Timeline controls
        $('#playPauseBtn').on('click', () => this.togglePlayPause());
        $('#restartBtn').on('click', () => this.restartAnimation());
        
        // Element selector
        $('#elementType').on('change', () => this.changeElement());
        
        // Theme selector
        $('.theme-btn').on('click', (e) => {
            const theme = $(e.target).closest('.theme-btn').data('theme');
            this.changeTheme(theme);
        });
        
        // History controls
        $('#clearHistoryBtn').on('click', () => this.clearHistory());
    }
    
    toggleColorPickers() {
        const animationType = $('#animationType').val();
        const colorPickers = $('.color-picker-group');
        const valueInputs = $('#startValue, #endValue').closest('.form-group');
        
        if (animationType === 'backgroundColor') {
            colorPickers.show();
            valueInputs.hide();
        } else {
            colorPickers.hide();
            valueInputs.show();
        }
    }
    
    updateStatus(message, isPlaying = false) {
        const statusElement = $('#animationStatus');
        const statusText = $('#statusText');
        
        statusText.text(message);
        
        if (isPlaying) {
            statusElement.addClass('playing');
        } else {
            statusElement.removeClass('playing');
        }
    }
    
    togglePlayPause() {
        if (this.isPlaying) {
            this.pauseAnimation();
        } else {
            this.animate();
        }
    }
    
    pauseAnimation() {
        if (this.currentAnimation) {
            this.currentAnimation.pause();
            this.isPlaying = false;
            this.updateStatus('Pausado');
            this.stopTimeline();
        }
    }
    
    updateConfig() {
        const animationType = $('#animationType').val();
        
        if (animationType === 'backgroundColor') {
            this.animationConfig = {
                type: animationType,
                direction: $('#direction').val(),
                easing: $('#easing').val(),
                duration: parseInt($('#duration').val()),
                delay: parseInt($('#delay').val()),
                startValue: $('#startColor').val(),
                endValue: $('#endColor').val()
            };
        } else {
            this.animationConfig = {
                type: animationType,
                direction: $('#direction').val(),
                easing: $('#easing').val(),
                duration: parseInt($('#duration').val()),
                delay: parseInt($('#delay').val()),
                startValue: $('#startValue').val(),
                endValue: $('#endValue').val()
            };
        }
        
        this.generateCode();
    }
    
    updateSliderValue(sliderId) {
        const value = $(`#${sliderId}`).val();
        const unit = sliderId === 'duration' || sliderId === 'delay' ? 'ms' : '';
        $(`#${sliderId}`).next('.slider-value').text(value + unit);
        
        if (sliderId === 'duration' || sliderId === 'delay') {
            this.updateConfig();
        }
    }
    
    updateSliderValues() {
        this.updateSliderValue('duration');
        this.updateSliderValue('delay');
        this.updateSliderValue('elementCount');
        this.updateSliderValue('staggerDelay');
    }
    
    updateDefaultValues() {
        const animationType = $('#animationType').val();
        let startValue, endValue;
        
        switch(animationType) {
            case 'translateX':
                startValue = '0';
                endValue = '100';
                break;
            case 'translateY':
                startValue = '0';
                endValue = '100';
                break;
            case 'scale':
                startValue = '1';
                endValue = '1.5';
                break;
            case 'rotate':
                startValue = '0';
                endValue = '360';
                break;
            case 'opacity':
                startValue = '1';
                endValue = '0';
                break;
            case 'backgroundColor':
                startValue = '#00ff88';
                endValue = '#ff6b6b';
                break;
            default:
                startValue = '0';
                endValue = '100';
        }
        
        if (animationType === 'backgroundColor') {
            $('#startColor').val(startValue);
            $('#startColorText').val(startValue);
            $('#endColor').val(endValue);
            $('#endColorText').val(endValue);
        } else {
            $('#startValue').val(startValue);
            $('#endValue').val(endValue);
        }
    }
    
    animate() {
        try {
            if (this.currentAnimation) {
                this.currentAnimation.pause();
            }
            
            const config = this.animationConfig;
            
            if (this.animationMode === 'multiple') {
                this.animateMultiple();
            } else {
                this.animateSingle();
            }
        } catch (error) {
            console.error('Animation error:', error);
            this.updateStatus('Erro na animação');
        }
    }
    
    animateSingle() {
        const element = $('#animatedElement');
        const config = this.animationConfig;
        
        // Check if element exists
        if (element.length === 0) {
            console.error('Animated element not found');
            return;
        }
        
        // Show single element and hide multiple elements
        element.show();
        $('.multiple-element').remove();
        
        // Reset element to initial state
        this.resetElement(element);
        
        // Parse values based on animation type
        const startValue = this.parseValue(config.startValue, config.type);
        const endValue = this.parseValue(config.endValue, config.type);
        
        // Create animation object
        const animationObj = {};
        animationObj[config.type] = [startValue, endValue];
        
        console.log('Single animation config:', {
            type: config.type,
            startValue,
            endValue,
            duration: config.duration,
            easing: config.easing
        });
        
        this.isPlaying = true;
        this.updateStatus('Animando elemento único...', true);
        this.startTimeline();
        
        this.currentAnimation = anime({
            targets: element[0],
            ...animationObj,
            duration: config.duration,
            delay: config.delay,
            easing: config.easing,
            direction: config.direction,
            autoplay: true
        });
        
        // Add animation completion callback
        this.currentAnimation.complete = () => {
            console.log('Single animation completed');
            this.isPlaying = false;
            this.updateStatus('Concluído');
            this.stopTimeline();
            this.addToHistory(config);
        };
    }
    
    parseValue(value, type) {
        // Parse value based on animation type
        switch(type) {
            case 'translateX':
            case 'translateY':
                return value + 'px';
            case 'scale':
            case 'opacity':
                return parseFloat(value);
            case 'rotate':
                return value + 'deg';
            case 'backgroundColor':
                return value;
            default:
                return value;
        }
    }
    
    resetElement(element) {
        // Reset all possible animation properties
        element.css({
            transform: 'translateX(0px) translateY(0px) scale(1) rotate(0deg)',
            opacity: '1',
            backgroundColor: ''
        });
    }
    
    reset() {
        if (this.currentAnimation) {
            this.currentAnimation.pause();
        }
        
        // Reset form values
        $('#animationType').val('translateX');
        $('#direction').val('normal');
        $('#easing').val('easeInOutQuad');
        $('#duration').val(1000);
        $('#delay').val(0);
        
        // Update default values based on animation type
        this.updateDefaultValues();
        this.toggleColorPickers();
        
        // Reset elements based on current mode
        if (this.animationMode === 'multiple') {
            $('.multiple-element').each((index, element) => {
                this.resetElement($(element));
            });
        } else {
            this.resetElement($('#animatedElement'));
            this.showSingleElement();
        }
        
        // Update config and code
        this.updateConfig();
        this.updateSliderValues();
        this.updateStatus('Pronto');
        this.isPlaying = false;
        this.stopTimeline();
    }
    
    loadPreset(presetName) {
        const preset = this.presets[presetName];
        if (!preset) return;
        
        // Update form values
        $('#animationType').val(preset.type);
        $('#direction').val('normal');
        $('#easing').val(preset.easing);
        $('#duration').val(preset.duration);
        $('#delay').val(0);
        
        if (preset.type === 'backgroundColor') {
            $('#startColor').val(preset.startValue);
            $('#startColorText').val(preset.startValue);
            $('#endColor').val(preset.endValue);
            $('#endColorText').val(preset.endValue);
        } else {
            $('#startValue').val(preset.startValue);
            $('#endValue').val(preset.endValue);
        }
        
        // Update config and animate
        this.updateConfig();
        this.updateSliderValues();
        this.toggleColorPickers();
        this.animate();
        
        // Visual feedback
        $(`.preset-btn[data-preset="${presetName}"]`).addClass('active');
        setTimeout(() => {
            $(`.preset-btn[data-preset="${presetName}"]`).removeClass('active');
        }, 200);
    }
    
    savePreset() {
        const presetName = $('#presetName').val().trim();
        if (!presetName) {
            alert('Por favor, insira um nome para o preset');
            return;
        }
        
        const config = { ...this.animationConfig };
        this.customPresets[presetName] = config;
        
        // Save to localStorage
        localStorage.setItem('vizmoCustomPresets', JSON.stringify(this.customPresets));
        
        // Update UI
        this.loadCustomPresets();
        
        // Clear input
        $('#presetName').val('');
        
        // Visual feedback
        this.updateStatus('Preset salvo!');
        setTimeout(() => {
            this.updateStatus('Pronto');
        }, 2000);
    }
    
    loadCustomPresets() {
        // Load from localStorage
        const saved = localStorage.getItem('vizmoCustomPresets');
        if (saved) {
            this.customPresets = JSON.parse(saved);
        }
        
        // Update UI
        const container = $('#customPresetsGrid');
        container.empty();
        
        Object.keys(this.customPresets).forEach(name => {
            const preset = this.customPresets[name];
            const btn = $(`
                <button class="custom-preset-btn" data-preset-name="${name}">
                    <span>${name}</span>
                    <button class="delete-preset" data-preset-name="${name}">
                        <i class="fas fa-trash"></i>
                    </button>
                </button>
            `);
            
            btn.on('click', (e) => {
                if (!$(e.target).hasClass('delete-preset')) {
                    this.loadCustomPreset(name);
                }
            });
            
            btn.find('.delete-preset').on('click', (e) => {
                e.stopPropagation();
                this.deleteCustomPreset(name);
            });
            
            container.append(btn);
        });
    }
    
    loadCustomPreset(presetName) {
        const preset = this.customPresets[presetName];
        if (!preset) return;
        
        // Update form values
        $('#animationType').val(preset.type);
        $('#direction').val(preset.direction);
        $('#easing').val(preset.easing);
        $('#duration').val(preset.duration);
        $('#delay').val(preset.delay);
        
        if (preset.type === 'backgroundColor') {
            $('#startColor').val(preset.startValue);
            $('#startColorText').val(preset.startValue);
            $('#endColor').val(preset.endValue);
            $('#endColorText').val(preset.endValue);
        } else {
            $('#startValue').val(preset.startValue);
            $('#endValue').val(preset.endValue);
        }
        
        // Update config and animate
        this.updateConfig();
        this.updateSliderValues();
        this.toggleColorPickers();
        this.animate();
        
        this.updateStatus(`Preset "${presetName}" carregado`);
    }
    
    deleteCustomPreset(presetName) {
        if (confirm(`Tem certeza que deseja deletar o preset "${presetName}"?`)) {
            delete this.customPresets[presetName];
            localStorage.setItem('vizmoCustomPresets', JSON.stringify(this.customPresets));
            this.loadCustomPresets();
            this.updateStatus('Preset deletado');
        }
    }
    
    addToHistory(config) {
        const historyItem = { 
            ...config, 
            timestamp: Date.now(),
            id: Date.now().toString()
        };
        this.animationHistory.unshift(historyItem);
        if (this.animationHistory.length > 10) {
            this.animationHistory.pop();
        }
        this.saveHistory();
        this.updateHistoryUI();
    }
    
    loadHistory() {
        const saved = localStorage.getItem('vizmoAnimationHistory');
        if (saved) {
            this.animationHistory = JSON.parse(saved);
        }
        this.updateHistoryUI();
    }
    
    saveHistory() {
        localStorage.setItem('vizmoAnimationHistory', JSON.stringify(this.animationHistory));
    }
    
    updateHistoryUI() {
        const container = $('#historyList');
        container.empty();
        
        this.animationHistory.forEach(item => {
            const timeAgo = this.getTimeAgo(item.timestamp);
            const element = $(`
                <div class="history-item" data-history-id="${item.id}">
                    <div class="history-info">
                        <div class="history-title">${this.getAnimationTitle(item)}</div>
                        <div class="history-details">${item.type} • ${item.duration}ms • ${item.easing}</div>
                    </div>
                    <div class="history-time">${timeAgo}</div>
                </div>
            `);
            
            element.on('click', () => this.loadFromHistory(item));
            container.append(element);
        });
    }
    
    getAnimationTitle(config) {
        const typeNames = {
            'translateX': 'Movimento X',
            'translateY': 'Movimento Y',
            'scale': 'Escala',
            'rotate': 'Rotação',
            'opacity': 'Opacidade',
            'backgroundColor': 'Cor de Fundo'
        };
        return typeNames[config.type] || config.type;
    }
    
    getTimeAgo(timestamp) {
        const now = Date.now();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        
        if (minutes < 1) return 'Agora';
        if (minutes < 60) return `${minutes}m`;
        if (hours < 24) return `${hours}h`;
        return `${Math.floor(hours / 24)}d`;
    }
    
    loadFromHistory(historyItem) {
        // Load configuration from history
        $('#animationType').val(historyItem.type);
        $('#direction').val(historyItem.direction);
        $('#easing').val(historyItem.easing);
        $('#duration').val(historyItem.duration);
        $('#delay').val(historyItem.delay);
        
        if (historyItem.type === 'backgroundColor') {
            $('#startColor').val(historyItem.startValue);
            $('#startColorText').val(historyItem.startValue);
            $('#endColor').val(historyItem.endValue);
            $('#endColorText').val(historyItem.endValue);
        } else {
            $('#startValue').val(historyItem.startValue);
            $('#endValue').val(historyItem.endValue);
        }
        
        this.updateConfig();
        this.updateSliderValues();
        this.toggleColorPickers();
        this.animate();
        
        this.updateStatus(`Carregado do histórico`);
    }
    
    clearHistory() {
        if (confirm('Tem certeza que deseja limpar todo o histórico?')) {
            this.animationHistory = [];
            this.saveHistory();
            this.updateHistoryUI();
            this.updateStatus('Histórico limpo');
        }
    }
    
    changeAnimationMode(mode) {
        this.animationMode = mode;
        
        // Update UI
        $('.mode-btn').removeClass('active');
        $(`.mode-btn[data-mode="${mode}"]`).addClass('active');
        
        // Show/hide multiple settings
        if (mode === 'multiple') {
            $('#multipleSettings').show();
            this.setupMultipleElements();
        } else {
            $('#multipleSettings').hide();
            this.showSingleElement();
        }
        
        // Update code generation
        this.generateCode();
        
        this.updateStatus(`Modo ${mode === 'single' ? 'único' : 'múltiplos'} ativado`);
    }
    
    setupMultipleElements() {
        const count = parseInt($('#elementCount').val()) || 3;
        const previewArea = $('.preview-area');
        
        // Clear existing multiple elements
        previewArea.find('.multiple-element').remove();
        
        // Create multiple elements
        for (let i = 0; i < count; i++) {
            const element = $(`<div class="multiple-element" data-index="${i}">
                <i class="fas fa-star"></i>
            </div>`);
            previewArea.append(element);
        }
        
        // Hide single element
        $('#animatedElement').hide();
    }
    
    showSingleElement() {
        $('.multiple-element').remove();
        $('#animatedElement').show();
    }
    
    animateMultiple() {
        try {
            const count = parseInt($('#elementCount').val()) || 3;
            const staggerDelay = parseInt($('#staggerDelay').val()) || 100;
            const config = this.animationConfig;
            
            // Setup multiple elements if not already done
            this.setupMultipleElements();
            
            // Check if multiple elements exist
            const multipleElements = $('.multiple-element');
            if (multipleElements.length === 0) {
                console.error('Multiple elements not found');
                return;
            }
            
            // Reset all elements
            multipleElements.each((index, element) => {
                this.resetElement($(element));
            });
            
            // Parse values based on animation type
            const startValue = this.parseValue(config.startValue, config.type);
            const endValue = this.parseValue(config.endValue, config.type);
            
            // Create animation object
            const animationObj = {};
            animationObj[config.type] = [startValue, endValue];
            
            console.log('Multiple animation config:', {
                type: config.type,
                startValue,
                endValue,
                duration: config.duration,
                easing: config.easing,
                count,
                staggerDelay
            });
            
            this.isPlaying = true;
            this.updateStatus('Animando múltiplos elementos...', true);
            this.startTimeline();
            
            this.currentAnimation = anime({
                targets: '.multiple-element',
                ...animationObj,
                duration: config.duration,
                delay: anime.stagger(staggerDelay),
                easing: config.easing,
                direction: config.direction,
                autoplay: true
            });
            
            this.currentAnimation.complete = () => {
                this.isPlaying = false;
                this.updateStatus('Múltiplos concluídos');
                this.stopTimeline();
                this.addToHistory(config);
            };
        } catch (error) {
            console.error('Multiple animation error:', error);
            this.updateStatus('Erro na animação múltipla');
        }
    }
    
    generateCode() {
        const config = this.animationConfig;
        let code = '';
        
        // Parse values for code generation
        const startValue = this.parseValue(config.startValue, config.type);
        const endValue = this.parseValue(config.endValue, config.type);
        
        if (this.animationMode === 'multiple') {
            const count = parseInt($('#elementCount').val()) || 3;
            const staggerDelay = parseInt($('#staggerDelay').val()) || 100;
            
            // Generate multiple elements code
            code += `// Multiple Elements Animation\n`;
            code += `const multipleAnimation = anime({\n`;
            code += `  targets: '.your-elements',\n`;
            code += `  ${config.type}: [${startValue}, ${endValue}],\n`;
            code += `  duration: ${config.duration},\n`;
            code += `  delay: anime.stagger(${staggerDelay}),\n`;
            code += `  easing: '${config.easing}',\n`;
            code += `  direction: '${config.direction}',\n`;
            code += `  autoplay: true\n`;
            code += `});\n\n`;
            
            // Add HTML example
            code += `// HTML Structure\n`;
            code += `// <div class="your-elements">Element 1</div>\n`;
            code += `// <div class="your-elements">Element 2</div>\n`;
            code += `// <div class="your-elements">Element 3</div>\n`;
        } else {
            // Generate single element code
            code += `// Single Element Animation\n`;
            code += `const animation = anime({\n`;
            code += `  targets: '.your-element',\n`;
            code += `  ${config.type}: [${startValue}, ${endValue}],\n`;
            code += `  duration: ${config.duration},\n`;
            code += `  delay: ${config.delay},\n`;
            code += `  easing: '${config.easing}',\n`;
            code += `  direction: '${config.direction}',\n`;
            code += `  autoplay: true\n`;
            code += `});\n\n`;
            
            // Add HTML example
            code += `// HTML Structure\n`;
            code += `// <div class="your-element">Your Element</div>`;
        }
        
        $('#codeOutput').text(code);
    }
    
    copyCode() {
        const code = $('#codeOutput').text();
        
        // Create temporary textarea to copy
        const textarea = document.createElement('textarea');
        textarea.value = code;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        
        // Visual feedback
        const btn = $('#copyCodeBtn');
        const originalText = btn.html();
        btn.html('<i class="fas fa-check"></i> Copiado!');
        btn.addClass('btn-primary').removeClass('btn-outline');
        
        this.updateStatus('Código copiado!');
        
        setTimeout(() => {
            btn.html(originalText);
            btn.removeClass('btn-primary').addClass('btn-outline');
            this.updateStatus('Pronto');
        }, 2000);
    }
    
    // Timeline functionality
    startTimeline() {
        if (this.timelineInterval) {
            clearInterval(this.timelineInterval);
        }
        
        const duration = this.animationConfig.duration;
        const startTime = Date.now();
        
        this.timelineInterval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            $('#timelineFill').css('width', `${progress * 100}%`);
            $('#timelineTime').text(`${Math.round(elapsed)}ms`);
            
            if (progress >= 1) {
                clearInterval(this.timelineInterval);
                this.timelineInterval = null;
            }
        }, 16); // 60fps
    }
    
    stopTimeline() {
        if (this.timelineInterval) {
            clearInterval(this.timelineInterval);
            this.timelineInterval = null;
        }
        $('#timelineFill').css('width', '0%');
        $('#timelineTime').text('0ms');
    }
    
    restartAnimation() {
        this.stopTimeline();
        this.animate();
    }
    
    // Element selector functionality
    initElementSelector() {
        this.changeElement();
    }
    
    changeElement() {
        const elementType = $('#elementType').val();
        const element = $('#animatedElement');
        
        // Clear existing content
        element.empty();
        
        switch(elementType) {
            case 'star':
                element.append('<i class="fas fa-star"></i>');
                break;
            case 'heart':
                element.append('<i class="fas fa-heart"></i>');
                break;
            case 'circle':
                element.append('<i class="fas fa-circle"></i>');
                break;
            case 'square':
                element.append('<i class="fas fa-square"></i>');
                break;
            case 'triangle':
                element.append('<i class="fas fa-play"></i>');
                element.find('i').css('transform', 'rotate(90deg)');
                break;
            case 'text':
                element.append('<span>Vizmo</span>');
                element.find('span').css('font-size', '1.2rem');
                break;
        }
    }
    
    // Theme functionality
    initTheme() {
        // Check for saved theme first
        const savedTheme = localStorage.getItem('vizmoTheme');
        
        if (savedTheme && savedTheme !== 'system') {
            this.changeTheme(savedTheme);
        } else {
            // Auto-detect system theme
            this.detectSystemTheme();
            // Mark system theme as active
            $('.theme-btn').removeClass('active');
            $('.theme-btn[data-theme="system"]').addClass('active');
        }
        
        // Listen for system theme changes
        this.listenForThemeChanges();
    }
    
    detectSystemTheme() {
        // Check if user prefers dark mode
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            this.changeTheme('dark');
        } else {
            this.changeTheme('light');
        }
    }
    
    listenForThemeChanges() {
        // Listen for system theme changes
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                // Only auto-change if user hasn't manually set a theme
                const savedTheme = localStorage.getItem('vizmoTheme');
                if (!savedTheme) {
                    this.detectSystemTheme();
                }
            });
        }
    }
    
    changeTheme(theme) {
        this.currentTheme = theme;
        
        if (theme === 'system') {
            localStorage.removeItem('vizmoTheme');
            this.detectSystemTheme();
            return;
        } else {
            localStorage.setItem('vizmoTheme', theme);
        }
        
        // Update theme buttons
        $('.theme-btn').removeClass('active');
        $(`.theme-btn[data-theme="${theme}"]`).addClass('active');
        
        // Apply theme
        $('body').removeClass('theme-dark theme-light theme-neon').addClass(`theme-${theme}`);
        
        this.updateStatus(`Tema ${theme} aplicado`);
    }
}

// Initialize the application when DOM is ready
$(document).ready(() => {
    window.vizmo = new Vizmo();
    
    // Add some initial animations for visual appeal
    $('.panel-section').each((index, element) => {
        $(element).css({
            'animation-delay': `${index * 0.1}s`
        });
    });
    
    // Add hover effects for better UX
    $('.form-control, .btn, .preset-btn').on('mouseenter', function() {
        $(this).addClass('hover');
    }).on('mouseleave', function() {
        $(this).removeClass('hover');
    });
    
    // Add tooltips for better UX
    $('.form-group label').each(function() {
        const label = $(this).text();
        const helpText = getHelpText(label);
        if (helpText) {
            $(this).addClass('tooltip');
            $(this).append(`<span class="tooltiptext">${helpText}</span>`);
        }
    });
});

// Helper function for tooltips
function getHelpText(label) {
    const helpTexts = {
        'Tipo de Animação': 'Escolha o tipo de transformação que será aplicada ao elemento',
        'Direção': 'Define como a animação se comporta: normal, reverso ou alternado',
        'Easing': 'Função de interpolação que define a curva de aceleração',
        'Duração (ms)': 'Tempo total da animação em milissegundos',
        'Delay (ms)': 'Tempo de espera antes de iniciar a animação',
        'Valor Inicial': 'Valor inicial da propriedade animada',
        'Valor Final': 'Valor final da propriedade animada',
        'Nome do Preset': 'Nome para salvar sua configuração atual'
    };
    
    return helpTexts[label] || '';
}

// Add CSS for hover effects
const style = document.createElement('style');
style.textContent = `
    .hover {
        transform: translateY(-1px) !important;
        box-shadow: 0 4px 15px rgba(0, 255, 136, 0.2) !important;
    }
    
    .preset-btn.active {
        background: rgba(0, 255, 136, 0.3) !important;
        border-color: #00ff88 !important;
        transform: scale(1.05) !important;
    }
    
    .animated-element.animating {
        pointer-events: none;
    }
`;
document.head.appendChild(style); 
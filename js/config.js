// Vizmo Configuration
const VizmoConfig = {
    // Animation Types
    animationTypes: {
        translateX: {
            label: 'Movimento Horizontal',
            unit: 'px',
            defaultStart: '0',
            defaultEnd: '100'
        },
        translateY: {
            label: 'Movimento Vertical',
            unit: 'px',
            defaultStart: '0',
            defaultEnd: '100'
        },
        scale: {
            label: 'Escala',
            unit: '',
            defaultStart: '1',
            defaultEnd: '1.5'
        },
        rotate: {
            label: 'Rotação',
            unit: 'deg',
            defaultStart: '0',
            defaultEnd: '360'
        },
        opacity: {
            label: 'Opacidade',
            unit: '',
            defaultStart: '1',
            defaultEnd: '0'
        },
        backgroundColor: {
            label: 'Cor de Fundo',
            unit: '',
            defaultStart: '#ffd700',
            defaultEnd: '#ff6b6b'
        }
    },

    // Easing Functions
    easingFunctions: [
        { value: 'easeInOutQuad', label: 'easeInOutQuad' },
        { value: 'easeInQuad', label: 'easeInQuad' },
        { value: 'easeOutQuad', label: 'easeOutQuad' },
        { value: 'easeInOutCubic', label: 'easeInOutCubic' },
        { value: 'easeInCubic', label: 'easeInCubic' },
        { value: 'easeOutCubic', label: 'easeOutCubic' },
        { value: 'easeInOutElastic', label: 'easeInOutElastic' },
        { value: 'easeInElastic', label: 'easeInElastic' },
        { value: 'easeOutElastic', label: 'easeOutElastic' },
        { value: 'linear', label: 'linear' }
    ],

    // Directions
    directions: [
        { value: 'normal', label: 'Normal' },
        { value: 'reverse', label: 'Reverso' },
        { value: 'alternate', label: 'Alternado' }
    ],

    // Slider Ranges
    sliderRanges: {
        duration: { min: 100, max: 3000, default: 1000 },
        delay: { min: 0, max: 2000, default: 0 },
        elementCount: { min: 1, max: 10, default: 3 },
        staggerDelay: { min: 0, max: 500, default: 100 }
    },

    // Presets
    presets: {
        bounce: {
            name: 'Bounce',
            icon: 'fas fa-bounce',
            config: {
                type: 'translateY',
                easing: 'easeInOutElastic',
                duration: 1200,
                startValue: '0',
                endValue: '-100'
            }
        },
        fade: {
            name: 'Fade',
            icon: 'fas fa-eye-slash',
            config: {
                type: 'opacity',
                easing: 'easeInOutQuad',
                duration: 800,
                startValue: '1',
                endValue: '0'
            }
        },
        slide: {
            name: 'Slide',
            icon: 'fas fa-arrow-right',
            config: {
                type: 'translateX',
                easing: 'easeInOutCubic',
                duration: 1000,
                startValue: '0',
                endValue: '200'
            }
        },
        scale: {
            name: 'Scale',
            icon: 'fas fa-expand',
            config: {
                type: 'scale',
                easing: 'easeInOutElastic',
                duration: 1000,
                startValue: '1',
                endValue: '1.5'
            }
        },
        rotate: {
            name: 'Rotate',
            icon: 'fas fa-redo',
            config: {
                type: 'rotate',
                easing: 'easeInOutCubic',
                duration: 1200,
                startValue: '0',
                endValue: '360'
            }
        },
        elastic: {
            name: 'Elastic',
            icon: 'fas fa-wave-square',
            config: {
                type: 'translateX',
                easing: 'easeInOutElastic',
                duration: 1500,
                startValue: '0',
                endValue: '150'
            }
        }
    },

    // UI Configuration
    ui: {
        colors: {
            primary: '#00ff88',
            secondary: '#1a1a1a',
            accent: '#00cc6a',
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
            glass: 'rgba(255, 255, 255, 0.1)',
            glassBorder: 'rgba(255, 255, 255, 0.2)'
        },
        animations: {
            fadeIn: 'fadeIn 0.6s ease-out',
            hover: 'all 0.3s ease',
            buttonPress: 'transform 0.1s ease'
        },
        breakpoints: {
            mobile: 768,
            tablet: 992,
            desktop: 1200
        }
    },

    // Keyboard Shortcuts
    shortcuts: {
        animate: { key: 'Enter', ctrl: true, description: 'Executar animação' },
        reset: { key: 'r', ctrl: true, description: 'Resetar configurações' },
        copy: { key: 'c', ctrl: true, description: 'Copiar código' }
    },

    // Tooltips
    tooltips: {
        'Tipo de Animação': 'Escolha o tipo de transformação que será aplicada ao elemento',
        'Direção': 'Define como a animação se comporta: normal, reverso ou alternado',
        'Easing': 'Função de interpolação que define a curva de aceleração',
        'Duração (ms)': 'Tempo total da animação em milissegundos',
        'Delay (ms)': 'Tempo de espera antes de iniciar a animação',
        'Valor Inicial': 'Valor inicial da propriedade animada',
        'Valor Final': 'Valor final da propriedade animada',
        'Número de Elementos': 'Quantidade de elementos para animação múltipla',
        'Delay entre Elementos (ms)': 'Tempo de espera entre cada elemento na sequência'
    },

    // Code Generation Templates
    codeTemplates: {
        single: `// Animation Configuration
const animation = anime({
    targets: '.your-element',
    {property}: [{startValue}, {endValue}],
    duration: {duration},
    delay: {delay},
    easing: '{easing}',
    direction: '{direction}',
    autoplay: true
});`,

        multiple: `// For multiple elements with stagger
const multipleAnimation = anime({
    targets: '.your-elements',
    {property}: [{startValue}, {endValue}],
    duration: {duration},
    delay: anime.stagger({staggerDelay}),
    easing: '{easing}',
    direction: '{direction}',
    autoplay: true
});`
    },

    // Default Configuration
    defaults: {
        animationType: 'translateX',
        direction: 'normal',
        easing: 'easeInOutQuad',
        duration: 1000,
        delay: 0,
        startValue: '0',
        endValue: '100',
        elementCount: 3,
        staggerDelay: 100
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VizmoConfig;
} else {
    window.VizmoConfig = VizmoConfig;
} 
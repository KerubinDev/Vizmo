# Vizmo 🎨✨

Uma ferramenta moderna e interativa para criação de animações com Anime.js, oferecendo uma experiência superior ao animista.net com mais controle e funcionalidades avançadas.

## 🚀 Características

### ✨ Interface Moderna
- **Design Glassmorphism** com efeitos de blur e transparência
- **UI Responsiva** que funciona perfeitamente em desktop e mobile
- **Animações suaves** e feedback visual instantâneo
- **Gradientes modernos** e paleta de cores harmoniosa

### 🎯 Funcionalidades Principais

#### **Configuração de Animações**
- **6 tipos de animação**: Movimento (X/Y), Escala, Rotação, Opacidade, Cor de Fundo
- **Controle completo**: Duração, Delay, Easing, Direção
- **Valores personalizáveis**: Inicial e final para cada propriedade
- **Editor de cores**: Seletor de cores para animações de background
- **Preview em tempo real** com elemento animável

#### **Sistema de Presets**
- **6 presets pré-configurados**: Bounce, Fade, Slide, Scale, Rotate, Elastic
- **Presets personalizados**: Salve e carregue suas próprias configurações
- **Local Storage**: Presets salvos automaticamente no navegador
- **Carregamento instantâneo** de configurações otimizadas
- **Feedback visual** ao aplicar presets

#### **Múltiplos Elementos**
- **Animações em sequência** com `anime.stagger()`
- **Controle de quantidade** de elementos (1-10)
- **Delay configurável** entre elementos
- **Preview visual** dos múltiplos elementos

#### **Geração de Código**
- **Código JavaScript** gerado automaticamente
- **Exemplos para elementos únicos** e múltiplos
- **Botão de copiar** com feedback visual
- **Sintaxe limpa** e pronta para uso
- **Histórico de animações**: Rastreia as últimas 10 animações

### 🎨 Experiência do Usuário

#### **Interface Intuitiva**
- **Layout em 3 painéis**: Controles, Preview, Código
- **Sliders interativos** com valores em tempo real
- **Tooltips informativos** para melhor compreensão
- **Indicadores visuais**: Status da animação em tempo real
- **Atalhos de teclado**: Ctrl+Enter (animar), Ctrl+R (reset), Ctrl+S (salvar), Space (play/pause)

#### **Design Responsivo**
- **Grid adaptativo** que se reorganiza em telas menores
- **Controles otimizados** para touch em dispositivos móveis
- **Navegação fluida** em todos os tamanhos de tela
- **PWA**: Instalável como aplicativo nativo
- **Funcionalidade offline**: Service Worker para cache

## 🛠️ Tecnologias

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos com glassmorphism
- **JavaScript ES6+** - Lógica da aplicação
- **Anime.js** - Biblioteca de animações
- **jQuery** - Manipulação do DOM
- **Font Awesome** - Ícones
- **Google Fonts** - Tipografia Inter

## 📁 Estrutura do Projeto

```
Vizmo/
├── index.html          # Página principal
├── css/
│   └── style.css      # Estilos modernos e responsivos
├── js/
│   └── app.js         # Lógica da aplicação
├── img/
│   └── logo.png       # Logo personalizada
├── assets/            # Recursos visuais adicionais
└── README.md          # Documentação
```

## 🚀 Como Usar

### **Instalação Local**
1. Clone ou baixe o projeto
2. Abra `index.html` em qualquer navegador moderno
3. Não requer servidor local - funciona diretamente

### **Uso Básico**
1. **Selecione o tipo** de animação desejada
2. **Configure os parâmetros** (duração, easing, valores)
3. **Clique em "Animar"** para ver o preview
4. **Copie o código** gerado para usar em seus projetos

### **Presets Rápidos**
- Clique em qualquer preset (Bounce, Fade, etc.)
- A animação será aplicada automaticamente
- Modifique os parâmetros conforme necessário

### **Múltiplos Elementos**
1. Configure a animação desejada
2. Ajuste o número de elementos (1-10)
3. Defina o delay entre elementos
4. Clique em "Animar Múltiplos"

## 🎯 Funcionalidades Avançadas

### **Sistema de Presets**
```javascript
// Exemplo de preset "bounce"
{
    type: 'translateY',
    easing: 'easeInOutElastic',
    duration: 1200,
    startValue: '0',
    endValue: '-100'
}
```

### **Geração de Código**
O sistema gera automaticamente código JavaScript limpo e funcional:

```javascript
// Exemplo de código gerado
const animation = anime({
    targets: '.your-element',
    translateX: [0, 100],
    duration: 1000,
    delay: 0,
    easing: 'easeInOutQuad',
    direction: 'normal',
    autoplay: true
});
```

### **Animações Múltiplas**
```javascript
// Para múltiplos elementos com stagger
const multipleAnimation = anime({
    targets: '.your-elements',
    translateX: [0, 100],
    duration: 1000,
    delay: anime.stagger(100),
    easing: 'easeInOutQuad',
    direction: 'normal',
    autoplay: true
});
```

## 🎨 Personalização

### **Cores e Temas**
O projeto usa variáveis CSS para fácil personalização:
- Gradiente principal: `#667eea` → `#764ba2`
- Cor de destaque: `#ffd700` (dourado)
- Efeitos glassmorphism configuráveis

### **Adicionando Novos Presets**
```javascript
// Em app.js, adicione ao objeto presets
newPreset: {
    type: 'rotate',
    easing: 'easeInOutCubic',
    duration: 1500,
    startValue: '0',
    endValue: '720'
}
```

## 🔧 Desenvolvimento

### **Estrutura do Código**
- **Classe MotionForge**: Gerencia toda a lógica da aplicação
- **Eventos jQuery**: Manipulação de interações do usuário
- **Anime.js**: Criação e controle das animações
- **CSS Modular**: Organização por seções funcionais

### **Extensibilidade**
O código foi estruturado para fácil extensão:
- Novos tipos de animação
- Presets adicionais
- Funcionalidades avançadas
- Temas personalizados

## 🌟 Diferenciais

### **Comparado ao animista.net**
- ✅ **Interface mais moderna** e intuitiva
- ✅ **Mais tipos de animação** disponíveis
- ✅ **Sistema de presets** pré-configurados
- ✅ **Animações múltiplas** com stagger
- ✅ **Geração de código** mais limpa
- ✅ **Design responsivo** completo
- ✅ **Feedback visual** aprimorado
- ✅ **Atalhos de teclado** para produtividade

## 📱 Compatibilidade

- **Navegadores**: Chrome, Firefox, Safari, Edge (versões modernas)
- **Dispositivos**: Desktop, Tablet, Mobile
- **Resoluções**: 320px - 4K (totalmente responsivo)

## 🚀 Roadmap

### **Próximas Funcionalidades**
- [ ] Sistema de salvamento de animações
- [ ] Exportação de animações como GIF/MP4
- [ ] Biblioteca de animações da comunidade
- [ ] Modo escuro/claro
- [ ] Mais tipos de easing
- [ ] Animações em SVG
- [ ] Timeline de animações
- [ ] Integração com frameworks (React, Vue)

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Agradecimentos

- **Anime.js** pela biblioteca de animações
- **Font Awesome** pelos ícones
- **Google Fonts** pela tipografia Inter
- **Comunidade open source** por inspiração

---

**Vizmo** - Transformando ideias em animações ✨
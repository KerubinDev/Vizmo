# 🚀 Vizmo - Início Rápido

## ⚡ Como Usar Agora

### 1. **Abra o Projeto**
```bash
# Simplesmente abra o arquivo index.html em qualquer navegador
# Ou use um servidor local:
python -m http.server 8000
# Depois acesse: http://localhost:8000
```

### 2. **Interface Principal**
O Vizmo tem 3 painéis principais:

#### 🎛️ **Painel Esquerdo - Controles**
- **Tipo de Animação**: Escolha entre movimento, escala, rotação, etc.
- **Duração/Delay**: Configure o tempo da animação
- **Easing**: Selecione a curva de aceleração
- **Valores**: Defina início e fim da animação
- **Presets**: Clique em Bounce, Fade, Slide, etc. para animações rápidas

#### 👁️ **Painel Central - Preview**
- **Elemento Animável**: Clique para testar animações
- **Visualização em Tempo Real**: Veja suas animações instantaneamente

#### 💻 **Painel Direito - Código**
- **Código Gerado**: JavaScript limpo e pronto para usar
- **Botão Copiar**: Copie o código para seus projetos
- **Múltiplos Elementos**: Configure animações em sequência

### 3. **Primeiros Passos**

#### **Criar uma Animação Básica:**
1. Selecione "Movimento Horizontal" no tipo
2. Ajuste a duração para 1000ms
3. Clique em "Animar"
4. Veja o elemento se mover!
5. Copie o código gerado

#### **Usar um Preset:**
1. Clique em "Bounce" nos presets
2. A animação será aplicada automaticamente
3. Modifique os parâmetros se quiser
4. Copie o código personalizado

#### **Criar Animação Múltipla:**
1. Configure a animação desejada
2. Ajuste o número de elementos (1-10)
3. Defina o delay entre elementos
4. Clique em "Animar Múltiplos"
5. Veja a sequência de animações!

### 4. **Atalhos de Teclado**
- `Ctrl + Enter`: Executar animação
- `Ctrl + R`: Resetar configurações
- `Ctrl + C`: Copiar código

### 5. **Exemplos Práticos**

#### **Botão com Hover:**
```javascript
const buttonAnimation = anime({
    targets: '.my-button',
    scale: [1, 1.1],
    duration: 300,
    easing: 'easeInOutQuad'
});
```

#### **Lista de Itens:**
```javascript
const listAnimation = anime({
    targets: '.list-item',
    translateX: [0, 20],
    opacity: [0, 1],
    delay: anime.stagger(100),
    duration: 800,
    easing: 'easeOutQuad'
});
```

#### **Loading Spinner:**
```javascript
const spinnerAnimation = anime({
    targets: '.spinner',
    rotate: [0, 360],
    duration: 1000,
    easing: 'linear',
    loop: true
});
```

### 6. **Página de Demonstração**
Acesse `demo.html` para ver exemplos práticos de todas as animações!

### 7. **Dicas Rápidas**

#### **Para Melhores Animações:**
- Use `easeInOutQuad` para movimentos suaves
- Use `easeInOutElastic` para efeitos bouncy
- Mantenha duração entre 300-1500ms
- Use delay para criar sequências

#### **Para Performance:**
- Evite animar muitas propriedades simultaneamente
- Use `transform` em vez de `left/top`
- Limite o número de elementos animados

#### **Para UX:**
- Animações devem ser rápidas e responsivas
- Use easing apropriado para cada contexto
- Teste em diferentes dispositivos

### 8. **Próximos Passos**

#### **Personalizar o Projeto:**
1. Edite `js/config.js` para adicionar novos presets
2. Modifique `css/style.css` para mudar cores/temas
3. Estenda `js/app.js` para novas funcionalidades

#### **Integrar em Seus Projetos:**
1. Copie o código gerado
2. Inclua Anime.js: `<script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>`
3. Cole o código no seu JavaScript
4. Ajuste os seletores CSS conforme necessário

### 9. **Solução de Problemas**

#### **Animação não funciona:**
- Verifique se Anime.js está carregado
- Confirme se o seletor CSS está correto
- Teste com valores mais simples primeiro

#### **Performance lenta:**
- Reduza o número de elementos animados
- Use `transform` em vez de propriedades de layout
- Evite animar muitas propriedades simultaneamente

#### **Código não copia:**
- Use Ctrl+C manualmente
- Verifique se o navegador permite copiar
- Tente em modo de desenvolvimento

### 10. **Recursos Adicionais**

- **Documentação Anime.js**: https://animejs.com/documentation/
- **Exemplos de Easing**: https://animejs.com/documentation/#easing
- **Comunidade**: GitHub Issues para suporte

---

**🎉 Parabéns! Você está pronto para criar animações incríveis com o Vizmo!**

*Precisa de ajuda? Consulte o README.md completo ou abra uma issue no GitHub.* 
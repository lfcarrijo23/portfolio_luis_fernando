// ===== PORTFÓLIO LUÍS FERNANDO CARRIJO - JAVASCRIPT =====

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa todas as funcionalidades
    initMobileNavigation();
    initFormValidation();
    initSmoothScrolling();
    initAnimations();
    initSkillBars();
    
    console.log('Portfólio Luís Fernando Carrijo carregado com sucesso!');
});

// ===== NAVEGAÇÃO MOBILE =====
function initMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle do menu mobile
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Fecha o menu ao clicar em um link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Fecha o menu ao clicar fora dele
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target) || hamburger.contains(event.target);
            
            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// ===== VALIDAÇÃO DE FORMULÁRIO =====
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Limpa mensagens de erro anteriores
            clearErrorMessages();
            
            // Valida todos os campos
            const isValid = validateForm();
            
            if (isValid) {
                // Simula o envio do formulário (em um projeto real, aqui seria feita a requisição para o servidor)
                showSuccessMessage();
                contactForm.reset();
            }
        });

        // Validação em tempo real
        const formInputs = contactForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                // Remove a mensagem de erro quando o usuário começa a digitar
                const errorElement = document.getElementById(this.name + 'Error');
                if (errorElement) {
                    errorElement.textContent = '';
                }
            });
        });
    }
}

// Função para validar o formulário completo
function validateForm() {
    let isValid = true;
    
    // Validação do nome
    const nome = document.getElementById('nome');
    if (!validateField(nome)) isValid = false;
    
    // Validação do email
    const email = document.getElementById('email');
    if (!validateField(email)) isValid = false;
    
    // Validação do assunto
    const assunto = document.getElementById('assunto');
    if (!validateField(assunto)) isValid = false;
    
    // Validação da mensagem
    const mensagem = document.getElementById('mensagem');
    if (!validateField(mensagem)) isValid = false;
    
    // Validação da checkbox de privacidade
    const privacidade = document.getElementById('privacidade');
    if (!validateField(privacidade)) isValid = false;
    
    return isValid;
}

// Função para validar um campo específico
function validateField(field) {
    const fieldName = field.name;
    const fieldValue = field.value.trim();
    const errorElement = document.getElementById(fieldName + 'Error');
    
    let isValid = true;
    let errorMessage = '';
    
    switch (fieldName) {
        case 'nome':
            if (fieldValue === '') {
                errorMessage = 'Por favor, digite seu nome completo.';
                isValid = false;
            } else if (fieldValue.length < 2) {
                errorMessage = 'O nome deve ter pelo menos 2 caracteres.';
                isValid = false;
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (fieldValue === '') {
                errorMessage = 'Por favor, digite seu e-mail.';
                isValid = false;
            } else if (!emailRegex.test(fieldValue)) {
                errorMessage = 'Por favor, digite um e-mail válido.';
                isValid = false;
            }
            break;
            
        case 'assunto':
            if (fieldValue === '') {
                errorMessage = 'Por favor, selecione um assunto.';
                isValid = false;
            }
            break;
            
        case 'mensagem':
            if (fieldValue === '') {
                errorMessage = 'Por favor, digite sua mensagem.';
                isValid = false;
            } else if (fieldValue.length < 10) {
                errorMessage = 'A mensagem deve ter pelo menos 10 caracteres.';
                isValid = false;
            }
            break;
            
        case 'privacidade':
            if (!field.checked) {
                errorMessage = 'Você deve concordar com a política de privacidade.';
                isValid = false;
            }
            break;
    }
    
    // Exibe ou remove a mensagem de erro
    if (errorElement) {
        errorElement.textContent = errorMessage;
    }
    
    // Adiciona/remove classe de erro no campo
    if (isValid) {
        field.classList.remove('error');
    } else {
        field.classList.add('error');
    }
    
    return isValid;
}

// Função para limpar todas as mensagens de erro
function clearErrorMessages() {
    const errorElements = document.querySelectorAll('.form-error');
    errorElements.forEach(element => {
        element.textContent = '';
    });
    
    const formFields = document.querySelectorAll('.form-input, .form-select, .form-textarea');
    formFields.forEach(field => {
        field.classList.remove('error');
    });
}

// Função para exibir mensagem de sucesso
function showSuccessMessage() {
    const messageElement = document.getElementById('formMessage');
    if (messageElement) {
        messageElement.style.display = 'block';
        messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Esconde a mensagem após 5 segundos
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 5000);
    }
}

// ===== ROLAGEM SUAVE =====
function initSmoothScrolling() {
    // Adiciona rolagem suave para todos os links internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== ANIMAÇÕES =====
function initAnimations() {
    // Observador de interseção para animações ao rolar a página
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Elementos para animar
    const animatedElements = document.querySelectorAll(
        '.highlight-card, .about-text, .timeline-item, .project-card, .info-card, .value-card, .cert-card, .future-card, .faq-item'
    );
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// ===== BARRAS DE HABILIDADES =====
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    if (skillBars.length > 0) {
        const observerOptions = {
            threshold: 0.5
        };
        
        const skillObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target;
                    const targetWidth = progressBar.style.width;
                    
                    // Reset da largura para animação
                    progressBar.style.width = '0%';
                    
                    // Anima a barra de progresso
                    setTimeout(() => {
                        progressBar.style.width = targetWidth;
                    }, 200);
                    
                    // Para de observar este elemento
                    skillObserver.unobserve(progressBar);
                }
            });
        }, observerOptions);
        
        skillBars.forEach(bar => {
            skillObserver.observe(bar);
        });
    }
}

// ===== UTILITÁRIOS =====

// Função para formatar telefone (máscara)
function formatPhone(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length <= 11) {
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        if (value.length < 14) {
            value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        }
    }
    
    input.value = value;
}

// Adiciona máscara de telefone se o campo existir
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('telefone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhone(this);
        });
    }
});

// ===== NAVEGAÇÃO ATIVA =====
function updateActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === '/' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Atualiza navegação ativa ao carregar a página
document.addEventListener('DOMContentLoaded', updateActiveNavigation);

// ===== MELHORIAS DE ACESSIBILIDADE =====

// Adiciona suporte para navegação por teclado no menu mobile
document.addEventListener('keydown', function(event) {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    // Fecha o menu mobile com a tecla Escape
    if (event.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===== PERFORMANCE =====

// Lazy loading para imagens (se necessário)
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if (images.length > 0) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ===== TRATAMENTO DE ERROS =====
window.addEventListener('error', function(event) {
    console.error('Erro no JavaScript:', event.error);
});

// ===== FEEDBACK VISUAL =====

// Adiciona efeito de ripple nos botões
function addRippleEffect() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(event) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Inicializa efeitos visuais
document.addEventListener('DOMContentLoaded', function() {
    addRippleEffect();
});

// ===== CSS DINÂMICO PARA EFEITOS =====
const style = document.createElement('style');
style.textContent = `
    .form-input.error,
    .form-select.error,
    .form-textarea.error {
        border-color: var(--accent-color) !important;
        box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1) !important;
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// ===== INICIALIZAÇÃO FINAL =====
console.log('JavaScript do Portfólio Luís Fernando Carrijo carregado com sucesso!');
console.log('Funcionalidades ativas: Navegação Mobile, Validação de Formulário, Animações, Barras de Habilidades');

// Exporta funções para uso global se necessário
window.PortfolioLF = {
    validateForm,
    formatPhone,
    updateActiveNavigation
};


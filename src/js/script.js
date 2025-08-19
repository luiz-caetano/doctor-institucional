// ===== INICIALIZAÇÃO ===== //
document.addEventListener('DOMContentLoaded', function() {
    initFAQ();
    initSmoothScroll();
    initMobileMenu();
    initContactForm();
    initScrollAnimations();
    initHeaderScroll();
});

// ===== FAQ TOGGLE ===== //
function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const answer = this.nextElementSibling;
            const isCurrentlyOpen = faqItem.classList.contains('active');
            
            // Fechar todas as outras respostas
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                    const otherAnswer = item.querySelector('.faq-answer');
                    otherAnswer.classList.remove('active');
                }
            });
            
            // Toggle da resposta atual
            if (isCurrentlyOpen) {
                faqItem.classList.remove('active');
                answer.classList.remove('active');
            } else {
                faqItem.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
}

// ===== SMOOTH SCROLL ===== //
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Fechar menu mobile se estiver aberto
                const navLinksContainer = document.querySelector('.nav-links');
                const mobileMenuBtn = document.querySelector('.mobile-menu');
                
                if (navLinksContainer && navLinksContainer.classList.contains('active')) {
                    navLinksContainer.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
}

// ===== MOBILE MENU ===== //
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            
            // Alterar ícone do menu
            const icon = this.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Fechar menu ao clicar fora
        document.addEventListener('click', function(e) {
            if (!mobileMenuBtn.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Fechar menu com ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
}

// ===== FORMULÁRIO DE CONTATO ===== //
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const phoneInput = document.getElementById('telefone');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhone(this);
        });
    }
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    // Obter dados do formulário
    const formData = new FormData(event.target);
    const nome = formData.get('nome').trim();
    const email = formData.get('email').trim();
    const telefone = formData.get('telefone').trim();
    const mensagem = formData.get('mensagem').trim();
    
    // Validação básica
    if (!nome || !email || !mensagem) {
        showMessage('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showMessage('Por favor, insira um e-mail válido.', 'error');
        return;
    }
    
    if (nome.length < 2) {
        showMessage('O nome deve ter pelo menos 2 caracteres.', 'error');
        return;
    }
    
    if (mensagem.length < 10) {
        showMessage('A mensagem deve ter pelo menos 10 caracteres.', 'error');
        return;
    }
    
    // Simular envio do formulário
    showMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
    event.target.reset();
}

// ===== VALIDAÇÃO DE EMAIL ===== //
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== FORMATAÇÃO DE TELEFONE ===== //
function formatPhone(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length <= 10) {
        value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else {
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    
    input.value = value;
}

// ===== MOSTRAR MENSAGENS ===== //
function showMessage(message, type) {
    // Remover mensagem anterior se existir
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Criar nova mensagem
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    
    // Estilos da mensagem
    messageDiv.style.cssText = `
        padding: 16px 20px;
        margin: 20px 0;
        border-radius: 12px;
        font-weight: 500;
        text-align: center;
        animation: slideDown 0.3s ease-out;
        ${type === 'success' 
            ? 'background: rgba(34, 197, 94, 0.1); color: #15803d; border: 1px solid rgba(34, 197, 94, 0.3);'
            : 'background: rgba(239, 68, 68, 0.1); color: #dc2626; border: 1px solid rgba(239, 68, 68, 0.3);'
        }
    `;
    
    // Adicionar estilos de animação se não existirem
    if (!document.querySelector('#message-styles')) {
        const styles = document.createElement('style');
        styles.id = 'message-styles';
        styles.textContent = `
            @keyframes slideDown {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            @keyframes slideUp {
                from {
                    opacity: 1;
                    transform: translateY(0);
                }
                to {
                    opacity: 0;
                    transform: translateY(-10px);
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Inserir mensagem no formulário
    const contactForm = document.getElementById('contact-form');
    const submitBtn = contactForm.querySelector('.btn-primary');
    contactForm.insertBefore(messageDiv, submitBtn);
    
    // Remover mensagem após 5 segundos
    setTimeout(() => {
        if (messageDiv && messageDiv.parentNode) {
            messageDiv.style.animation = 'slideUp 0.3s ease-in forwards';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 300);
        }
    }, 5000);
}

// ===== HEADER SCROLL EFFECT ===== //
function initHeaderScroll() {
    const header = document.querySelector('header');
    
    function updateHeader() {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 1px 20px rgba(0, 0, 0, 0.05)';
        }
    }
    
    window.addEventListener('scroll', updateHeader);
    updateHeader(); // Executar uma vez no carregamento
}

// ===== ANIMAÇÕES DE ENTRADA ===== //
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Elementos para animar
    const animatedElements = [
        '.service-card',
        '.credential-card',
        '.faq-item',
        '.contact-item'
    ];
    
    animatedElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    });
}

// ===== ACESSIBILIDADE ===== //
// Navegação por teclado no FAQ
document.addEventListener('keydown', function(e) {
    if (e.target.classList.contains('faq-question')) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.target.click();
        }
    }
});

// ===== UTILITÁRIOS ===== //
// Debounce function para otimizar eventos de scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Otimizar scroll events
const debouncedScrollHandler = debounce(() => {
    // Qualquer lógica adicional de scroll pode ser adicionada aqui
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ===== INICIALIZAÇÃO ADICIONAL ===== //
window.addEventListener('load', function() {
    // Remover qualquer classe de loading se existir
    document.body.classList.remove('loading');
    
    // Adicionar classe indicando que a página foi carregada
    document.body.classList.add('loaded');
});

// ===== ERROR HANDLING ===== //
window.addEventListener('error', function(e) {
    console.error('Erro JavaScript:', e.error);
});

// ===== PERFORMANCE MONITORING ===== //
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
            
            // Log performance metrics (apenas em desenvolvimento)
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                console.log('Performance Metrics:');
                console.log(`- Page Load Time: ${loadTime}ms`);
                console.log(`- DOM Content Loaded: ${perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart}ms`);
                console.log(`- First Contentful Paint: ${performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 'N/A'}ms`);
            }
        }, 100);
    });
}

// ===== LAZY LOADING DE IMAGENS ===== //
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// ===== TEMA ESCURO/CLARO (OPCIONAL) ===== //
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const theme = document.documentElement.getAttribute('data-theme');
            const newTheme = theme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
}

// ===== COOKIES CONSENT (OPCIONAL) ===== //
function initCookiesConsent() {
    const cookieConsent = document.querySelector('.cookie-consent');
    const acceptBtn = document.querySelector('.cookie-accept');
    const hasConsent = localStorage.getItem('cookie-consent');
    
    if (!hasConsent && cookieConsent) {
        cookieConsent.style.display = 'block';
        
        if (acceptBtn) {
            acceptBtn.addEventListener('click', function() {
                localStorage.setItem('cookie-consent', 'accepted');
                cookieConsent.style.display = 'none';
            });
        }
    }
}

// ===== SCROLL TO TOP ===== //
function initScrollToTop() {
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
        
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===== INICIALIZAÇÃO COMPLETA ===== //
document.addEventListener('DOMContentLoaded', function() {
    initFAQ();
    initSmoothScroll();
    initMobileMenu();
    initContactForm();
    initScrollAnimations();
    initHeaderScroll();
    initLazyLoading();
    initThemeToggle();
    initCookiesConsent();
    initScrollToTop();
});

// ===== SERVICE WORKER (OPCIONAL) ===== //
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}
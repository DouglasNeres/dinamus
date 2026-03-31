// ================================
// MOBILE MENU TOGGLE
// ================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ================================
// SCROLL ANIMATIONS
// ================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) translateX(0)';
        }
    });
}, observerOptions);

// Observar elementos com classes de animação
document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => {
    observer.observe(el);
});

// ================================
// CONTACT MODAL
// ================================
const contactModal = document.getElementById('contactModal');
const closeBtn = document.querySelector('.close-modal');

function openContact() {
    contactModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeContact() {
    contactModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeContact);

window.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        closeContact();
    }
});

// ================================
// FORM SUBMISSION
// ================================
function handleSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const instrument = document.getElementById('instrument').value;

    // Criar mensagem para WhatsApp
    const message = `Olá! Gostaria de começar aulas de ${instrument}. Meu nome é ${name}, telefone: ${phone} e email: ${email}`;
    const encodedMessage = encodeURIComponent(message);

    // Abrir WhatsApp
    window.open(`https://wa.me/5588992514616?text=${encodedMessage}`, '_blank');

    // Limpar formulário
    event.target.reset();
    closeContact();

    // Mostrar mensagem de sucesso
    showSuccessMessage();
}

function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = 'Mensagem enviada com sucesso! 🎵';
    document.body.appendChild(successDiv);

    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

// ================================
// NAVBAR SCROLL EFFECT
// ================================
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-md)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ================================
// SMOOTH SCROLL POLYFILL
// ================================
// Já temos scroll-behavior: smooth no CSS, mas vamos garantir compatibilidade

// ================================
// TECH DETECTION & OPTIMIZATION
// ================================
// Detect video support e adicionar fallback se necessário
const videos = document.querySelectorAll('video');
videos.forEach(video => {
    video.addEventListener('error', () => {
        video.style.backgroundColor = '#ddd';
        video.textContent = 'Vídeo não disponível';
    });
});

// ================================
// LOADING OPTIMIZATION
// ================================
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ================================
// SCROLL TO TOP BUTTON
// ================================
function createScrollToTopButton() {
    const btn = document.createElement('button');
    btn.id = 'scrollToTop';
    btn.innerHTML = '↑';
    btn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #A8213E 0%, #8B1A32 100%);
        color: #FFFFFF;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.5rem;
        font-weight: bold;
        display: none;
        z-index: 99;
        box-shadow: 0 4px 15px rgba(168, 33, 62, 0.3);
        transition: all 0.3s;
    `;

    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            btn.style.display = 'flex';
            btn.style.alignItems = 'center';
            btn.style.justifyContent = 'center';
        } else {
            btn.style.display = 'none';
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-5px)';
        btn.style.boxShadow = '0 8px 25px rgba(168, 33, 62, 0.4)';
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
        btn.style.boxShadow = '0 4px 15px rgba(168, 33, 62, 0.3)';
    });
}

// Criar botão scroll to top quando página carrega
window.addEventListener('load', createScrollToTopButton);

// ================================
// ANIMATION STAGGER
// ================================
function staggerElements() {
    const cards = document.querySelectorAll('.course-card, .diferencial-card, .nivel-card');
    cards.forEach((card, index) => {
        if (!card.style.animationDelay) {
            card.style.animationDelay = `${index * 0.1}s`;
        }
    });
}

window.addEventListener('DOMContentLoaded', staggerElements);

// ================================
// TEXT ANIMATION ON SCROLL
// ================================
function createTextReveal() {
    const sectionTitles = document.querySelectorAll('.section-title');

    sectionTitles.forEach(title => {
        const titleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    titleObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        title.style.opacity = '0';
        title.style.transform = 'translateY(20px)';
        title.style.transition = 'all 0.6s ease-out';
        titleObserver.observe(title);
    });
}

window.addEventListener('DOMContentLoaded', createTextReveal);

// ================================
// SUCCESS MESSAGE STYLE
// ================================
const style = document.createElement('style');
style.textContent = `
    .success-message {
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
        font-weight: 600;
        z-index: 1001;
        animation: slideInRight 0.3s ease-out;
    }

    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @media (max-width: 480px) {
        #scrollToTop {
            width: 40px !important;
            height: 40px !important;
            bottom: 20px !important;
            right: 20px !important;
            font-size: 1.2rem !important;
        }
    }
`;
document.head.appendChild(style);

// ================================
// PERFORMANCE MONITORING
// ================================
if ('PerformanceObserver' in window) {
    const perfObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.duration > 3000) {
                console.warn('Slow interaction detected:', entry);
            }
        }
    });

    try {
        perfObserver.observe({ entryTypes: ['longtask'] });
    } catch (e) {
        // Longtask API não suportada
    }
}

// ================================
// PRINT CONSOLE MESSAGE
// ================================
console.log('%c🎵 Bem-vindo à Dinamus!', 'font-size: 20px; color: #FFB947; font-weight: bold;');
console.log('Transforme sua paixão por música em realidade!');

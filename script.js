// Navegação Mobile
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Scroll suave para links internos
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

// Animação de números (contador) aprimorada
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 segundos
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateNumber = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.floor(current) + '+';
                requestAnimationFrame(updateNumber);
            } else {
                stat.textContent = target + '+';
            }
        };
        
        updateNumber();
    });
}

// Sistema de animações de entrada aprimorado
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .rotate-in');
    
    elements.forEach((element, index) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            setTimeout(() => {
                element.classList.add('visible');
            }, index * 100); // Delay escalonado
        }
    });
}

// Animação da barra de satisfação aprimorada
function animateRatingBar() {
    const ratingBar = document.querySelector('.rating-fill');
    if (ratingBar) {
        const ratingSection = document.querySelector('.satisfacao');
        const sectionTop = ratingSection.getBoundingClientRect().top;
        
        if (sectionTop < window.innerHeight - 150) {
            ratingBar.classList.add('animate');
        }
    }
}

// Efeito parallax nas estrelas aprimorado
function parallaxStars() {
    const stars = document.querySelector('.stars');
    if (stars) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        stars.style.transform = `translateY(${rate}px) rotate(${scrolled * 0.01}deg)`;
    }
}

// Navbar transparente/sólida baseada no scroll
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        navbar.style.backdropFilter = 'blur(15px)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
}

// Animação dos pilares do método aprimorada
function animatePillars() {
    const pillars = document.querySelectorAll('.pillar');
    
    pillars.forEach((pillar, index) => {
        const pillarTop = pillar.getBoundingClientRect().top;
        
        if (pillarTop < window.innerHeight - 100) {
            setTimeout(() => {
                pillar.style.opacity = '1';
                pillar.style.transform = 'translateY(0) scale(1)';
                pillar.classList.add('enhanced-hover');
            }, index * 200);
        }
    });
}

// Inicializar animações dos pilares
function initPillarsAnimation() {
    const pillars = document.querySelectorAll('.pillar');
    pillars.forEach(pillar => {
        pillar.style.opacity = '0';
        pillar.style.transform = 'translateY(50px) scale(0.9)';
        pillar.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
}

// Animação do foguete mais dinâmica e realista
function enhanceRocketAnimation() {
    const rocket = document.querySelector('.rocket');
    const fuelBars = document.querySelectorAll('.fuel-bar');
    const rocketTrail = document.querySelector('.rocket-trail');
    
    if (rocket) {
        // Movimento mais suave e realista do foguete
        let time = 0;
        const animateRocket = () => {
            time += 0.02;
            const baseY = Math.sin(time) * 15;
            const baseRotation = Math.sin(time * 0.5) * 2;
            const baseScale = 1 + Math.sin(time * 1.5) * 0.05;
            
            rocket.style.transform = `translateY(${baseY}px) rotate(${-45 + baseRotation}deg) scale(${baseScale})`;
            
            // Animação da trilha baseada no movimento do foguete
            if (rocketTrail) {
                const trailIntensity = 1 + Math.abs(baseY) * 0.02;
                rocketTrail.style.transform = `scaleY(${trailIntensity})`;
                rocketTrail.style.opacity = 0.6 + Math.abs(baseY) * 0.02;
            }
            
            requestAnimationFrame(animateRocket);
        };
        animateRocket();
        
        // Animação das barras de combustível com efeitos visuais
        fuelBars.forEach((bar, index) => {
            let fuelTime = 0;
            const animateFuel = () => {
                fuelTime += 0.03 + index * 0.01;
                const intensity = 1 + Math.sin(fuelTime) * 0.1;
                const glow = Math.abs(Math.sin(fuelTime)) * 0.5 + 0.5;
                
                bar.style.transform = `scale(${intensity}) translateY(${Math.sin(fuelTime * 2) * 3}px)`;
                bar.style.boxShadow = `0 5px 20px rgba(100, 181, 246, ${glow * 0.5})`;
                
                requestAnimationFrame(animateFuel);
            };
            setTimeout(() => animateFuel(), index * 500);
        });
    }
}

// Efeito de digitação aprimorado
function typewriterEffect(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    element.style.borderRight = '3px solid #64b5f6';
    
    function typeWriter() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, speed + Math.random() * 50); // Velocidade variável
        } else {
            // Remover cursor após completar
            setTimeout(() => {
                element.style.borderRight = 'none';
            }, 1000);
        }
    }
    
    typeWriter();
}

// Aplicar efeito de digitação a múltiplos elementos
function initTypewriterEffect() {
    const heroTitle = document.querySelector('.hero-title');
    const sectionTitles = document.querySelectorAll('.section-title');
    
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        setTimeout(() => {
            typewriterEffect(heroTitle, originalText, 120);
        }, 1500);
    }
    
    // Aplicar efeito de brilho aos títulos de seção
    sectionTitles.forEach(title => {
        title.classList.add('shine-text');
    });
}

// Animação de hover aprimorada para cards de serviços
function initServiceCardsAnimation() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.classList.add('enhanced-hover');
        
        // Adicionar efeito de ondulação
        card.classList.add('ripple-effect');
        
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-15px) scale(1.03)';
            card.style.boxShadow = '0 25px 50px rgba(100, 181, 246, 0.4)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 10px 30px rgba(100, 181, 246, 0.2)';
        });
    });
}

// Animação de crescimento para ícones aprimorada
function initIconGrowthAnimation() {
    const icons = document.querySelectorAll('.pillar-icon, .strategy-icon, .retention-icon, .management-icon');
    
    icons.forEach(icon => {
        icon.classList.add('float-animation');
        
        icon.addEventListener('mouseenter', () => {
            icon.style.transform = 'scale(1.3) rotate(10deg) translateY(-5px)';
            icon.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            icon.style.filter = 'drop-shadow(0 10px 20px rgba(100, 181, 246, 0.5))';
        });
        
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = 'scale(1) rotate(0deg) translateY(0px)';
            icon.style.filter = 'none';
        });
    });
}

// Partículas flutuantes aprimoradas
function createFloatingParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'floating-particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    document.body.appendChild(particlesContainer);
    
    // Criar diferentes tipos de partículas
    const particleTypes = [
        { color: 'rgba(100, 181, 246, 0.4)', size: 4 },
        { color: 'rgba(106, 27, 154, 0.3)', size: 3 },
        { color: 'rgba(255, 255, 255, 0.2)', size: 2 },
    ];
    
    particleTypes.forEach((type, typeIndex) => {
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            const duration = 8 + Math.random() * 12;
            const delay = Math.random() * 5;
            
            particle.style.cssText = `
                position: absolute;
                width: ${type.size}px;
                height: ${type.size}px;
                background: ${type.color};
                border-radius: 50%;
                animation: floatParticle ${duration}s infinite linear;
                animation-delay: ${delay}s;
                left: ${Math.random() * 100}%;
                top: 100%;
                box-shadow: 0 0 10px ${type.color};
            `;
            
            particlesContainer.appendChild(particle);
        }
    });
    
    // CSS para animação das partículas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% {
                transform: translateY(0px) translateX(0px) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Sistema de revelação de seções aprimorado
function initSectionReveal() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(80px)';
        section.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        section.style.transitionDelay = `${index * 0.1}s`;
    });
}

function revealSections() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        
        if (sectionTop < window.innerHeight - 150) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
}

// Animação de crescimento para barras de progresso
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach(bar => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    bar.classList.add('animate');
                }
            });
        });
        
        observer.observe(bar);
    });
}

// Efeito de cursor personalizado
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(100, 181, 246, 0.8), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        mix-blend-mode: difference;
    `;
    
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    // Aumentar cursor em elementos interativos
    document.querySelectorAll('a, button, .pillar, .service-card').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.background = 'radial-gradient(circle, rgba(106, 27, 154, 0.8), transparent)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'radial-gradient(circle, rgba(100, 181, 246, 0.8), transparent)';
        });
    });
}

// Event Listeners otimizados
let ticking = false;

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(() => {
            handleScrollAnimations();
            animateRatingBar();
            parallaxStars();
            handleNavbarScroll();
            animatePillars();
            revealSections();
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);

window.addEventListener('load', () => {
    // Inicializar todas as animações com delays apropriados
    setTimeout(() => {
        initPillarsAnimation();
        enhanceRocketAnimation();
        initServiceCardsAnimation();
        initIconGrowthAnimation();
        createFloatingParticles();
        initSectionReveal();
        initProgressBars();
        initCustomCursor();
    }, 500);
    
    setTimeout(() => {
        initTypewriterEffect();
    }, 1000);
    
    setTimeout(() => {
        animateNumbers();
    }, 2000);
    
    // Trigger inicial para animações baseadas em scroll
    requestTick();
});

// Adicionar interatividade aprimorada aos botões CTA
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', (e) => {
        // Efeito de ripple aprimorado
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.5), transparent);
            border-radius: 50%;
            transform: scale(0);
            animation: rippleEffect 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 800);
    });
});

// CSS para efeito ripple aprimorado
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Performance monitoring
function initPerformanceMonitoring() {
    const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.entryType === 'measure') {
                console.log(`${entry.name}: ${entry.duration}ms`);
            }
        }
    });
    
    observer.observe({ entryTypes: ['measure'] });
}

// Inicializar monitoramento de performance em desenvolvimento
if (window.location.hostname === 'localhost') {
    initPerformanceMonitoring();
}

// Console log aprimorado
console.log(`
🚀 Apollo Lab Landing Page
✨ JavaScript carregado com sucesso!
🎨 Animações ativadas
⚡ Performance otimizada
`);

// Adicionar classes de animação aos elementos apropriados
document.addEventListener('DOMContentLoaded', () => {
    // Adicionar classes de animação baseadas na posição dos elementos
    document.querySelectorAll('.objetivo-item:nth-child(odd)').forEach(item => {
        item.classList.add('slide-in-left');
    });
    
    document.querySelectorAll('.objetivo-item:nth-child(even)').forEach(item => {
        item.classList.add('slide-in-right');
    });
    
    document.querySelectorAll('.stat-item').forEach(item => {
        item.classList.add('scale-in');
    });
    
    document.querySelectorAll('.platform-item, .strategy-item').forEach(item => {
        item.classList.add('fade-in');
    });
    
    document.querySelectorAll('.service-card').forEach(item => {
        item.classList.add('rotate-in');
    });
});


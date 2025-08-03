// MASTER STORE - Enhanced Animations & Interactions - Version 4.0

// Global variables
let gamesData = {};
let isLoading = false;
let particles = [];
let animationFrameId;
let mousePosition = { x: 0, y: 0 };
let isMouseMoving = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    // Show loading screen with enhanced animations
    showLoadingScreen();
    
    // Initialize all components after a short delay
    setTimeout(() => {
        initializeComponents();
        hideLoadingScreen();
    }, 3000);
}

// Initialize all components
function initializeComponents() {
    setupNavigation();
    setupScrollAnimations();
    setupButtonEffects();
    setupParticles();
    setupRippleEffects();
    setupParallax();
    setupCounterAnimations();
    setupSecurityPost();
    setupIntersectionObserver();
    setupKeyboardNavigation();
    setupLazyLoading();
    setupMouseTracker();
    setupFloatingElements();
    setupTextAnimations();
    setupCardAnimations();
    setupBackgroundAnimations();
    setupSoundEffects();
    loadGamesData();
}

// Enhanced Loading screen functions
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.remove('hidden');
        
        // Add dynamic loading text animation
        const loadingText = loadingScreen.querySelector('.loading-text');
        if (loadingText) {
            animateLoadingText(loadingText);
        }
        
        // Add logo rotation animation
        const logo = loadingScreen.querySelector('.loading-logo-img');
        if (logo) {
            animateLoadingLogo(logo);
        }
    }
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.animation = 'fadeOut 1s ease-out forwards';
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 1000);
    }
}

function animateLoadingText(element) {
    const texts = ['جاري التحميل...', 'تحضير المحتوى...', 'تحميل الألعاب...', 'تجهيز التفاعلات...'];
    let currentIndex = 0;
    
    setInterval(() => {
        element.style.animation = 'textFadeOut 0.3s ease-out';
        setTimeout(() => {
            element.textContent = texts[currentIndex];
            element.style.animation = 'textFadeIn 0.3s ease-out';
            currentIndex = (currentIndex + 1) % texts.length;
        }, 300);
    }, 2000);
}

function animateLoadingLogo(element) {
    let rotation = 0;
    const animate = () => {
        rotation += 2;
        element.style.transform = `rotate(${rotation}deg) scale(${1 + Math.sin(rotation * 0.02) * 0.1})`;
        if (document.getElementById('loadingScreen') && !document.getElementById('loadingScreen').classList.contains('hidden')) {
            requestAnimationFrame(animate);
        }
    };
    animate();
}

// Enhanced Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id], main[id]');
    
    // Add click animations to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link with animation
            this.classList.add('active');
            
            // Create ripple effect
            createRippleEffect(this, e);
            
            // Smooth scroll to section
            const targetId = this.getAttribute('data-section');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
        
        // Add hover animations
        link.addEventListener('mouseenter', function() {
            this.style.animation = 'navLinkHover 0.3s ease-out forwards';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.animation = 'navLinkLeave 0.3s ease-out forwards';
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id], main[id]');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === currentSection) {
            link.classList.add('active');
        }
    });
}

// Enhanced Scroll Animations
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in-up, .game-card, .stat-card, .footer-feature');
    
    animatedElements.forEach(element => {
        element.classList.add('animate-on-scroll');
    });
    
    // Add parallax effect to header
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        const headerBg = document.querySelector('.header-bg');
        
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        if (headerBg) {
            headerBg.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 + scrolled * 0.0005})`;
        }
        
        // Add floating animation to navigation
        const nav = document.querySelector('.main-nav');
        if (nav) {
            if (scrolled > 100) {
                nav.style.transform = 'translateY(0) scale(0.95)';
                nav.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
            } else {
                nav.style.transform = 'translateY(0) scale(1)';
                nav.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }
        }
    });
}

// Enhanced Button Effects
function setupButtonEffects() {
    const buttons = document.querySelectorAll('button, .nav-link, .whatsapp-group, .facebook-link');
    
    buttons.forEach(button => {
        // Add ripple effect on click
        button.addEventListener('click', function(e) {
            createRippleEffect(this, e);
        });
        
        // Add magnetic effect on hover
        button.addEventListener('mouseenter', function(e) {
            this.style.animation = 'buttonHover 0.3s ease-out forwards';
        });
        
        button.addEventListener('mouseleave', function(e) {
            this.style.animation = 'buttonLeave 0.3s ease-out forwards';
        });
        
        // Add mouse move effect for magnetic buttons
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0) scale(1)';
        });
    });
}

// Enhanced Particle System
function setupParticles() {
    createParticleContainer();
    initializeParticles();
    animateParticles();
}

function createParticleContainer() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles';
    particleContainer.id = 'particles';
    document.body.appendChild(particleContainer);
}

function initializeParticles() {
    const particleContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 3 + 1;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        
        // Random colors
        const colors = ['#6366F1', '#8B5CF6', '#14B8A6', '#F59E0B'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        particleContainer.appendChild(particle);
        particles.push({
            element: particle,
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: size
        });
    }
}

function animateParticles() {
    particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Bounce off edges
        if (particle.x <= 0 || particle.x >= window.innerWidth) {
            particle.vx *= -1;
        }
        if (particle.y <= 0 || particle.y >= window.innerHeight) {
            particle.vy *= -1;
        }
        
        // Mouse interaction
        if (isMouseMoving) {
            const dx = mousePosition.x - particle.x;
            const dy = mousePosition.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                particle.vx += dx * 0.0001;
                particle.vy += dy * 0.0001;
            }
        }
        
        particle.element.style.left = particle.x + 'px';
        particle.element.style.top = particle.y + 'px';
    });
    
    animationFrameId = requestAnimationFrame(animateParticles);
}

// Enhanced Ripple Effects
function setupRippleEffects() {
    const rippleElements = document.querySelectorAll('.game-card, .stat-card, .view-packages-btn');
    
    rippleElements.forEach(element => {
        element.classList.add('ripple');
    });
}

function createRippleEffect(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple-effect');
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Enhanced Parallax Effects
function setupParallax() {
    const parallaxElements = document.querySelectorAll('.game-card, .stat-card, .security-card, .cta-card');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.1 + (index % 3) * 0.05;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Enhanced Counter Animations
function setupCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        // Start animation when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Enhanced Security Post
function setupSecurityPost() {
    const securityPost = document.getElementById('securityPost');
    
    if (securityPost) {
        // Auto-hide after 10 seconds
        setTimeout(() => {
            securityPost.style.animation = 'slideOutRight 0.5s ease-out forwards';
        }, 10000);
        
        // Add floating animation
        let floatDirection = 1;
        setInterval(() => {
            const currentTransform = securityPost.style.transform || 'translateY(0px)';
            const currentY = parseFloat(currentTransform.match(/translateY\(([^)]+)\)/)?.[1] || 0);
            const newY = currentY + (floatDirection * 2);
            
            if (Math.abs(newY) > 10) {
                floatDirection *= -1;
            }
            
            securityPost.style.transform = `translateY(${newY}px)`;
        }, 100);
    }
}

function closeSecurityPost() {
    const securityPost = document.getElementById('securityPost');
    if (securityPost) {
        securityPost.style.animation = 'slideOutRight 0.5s ease-out forwards';
        setTimeout(() => {
            securityPost.style.display = 'none';
        }, 500);
    }
}

// Enhanced Intersection Observer
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Add staggered animation for grid items
                if (entry.target.classList.contains('game-card')) {
                    const cards = document.querySelectorAll('.game-card');
                    const index = Array.from(cards).indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Enhanced Keyboard Navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        const gameCards = document.querySelectorAll('.game-card');
        const currentFocus = document.activeElement;
        
        if (e.key === 'Tab') {
            // Add focus animations
            setTimeout(() => {
                if (document.activeElement.classList.contains('game-card')) {
                    document.activeElement.style.animation = 'focusGlow 0.3s ease-out forwards';
                }
            }, 10);
        }
        
        if (e.key === 'Enter' && currentFocus.classList.contains('game-card')) {
            currentFocus.click();
        }
    });
}

// Enhanced Lazy Loading
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.animation = 'imageLoad 0.5s ease-out forwards';
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Mouse Tracker
function setupMouseTracker() {
    document.addEventListener('mousemove', (e) => {
        mousePosition.x = e.clientX;
        mousePosition.y = e.clientY;
        isMouseMoving = true;
        
        // Create mouse trail effect
        createMouseTrail(e.clientX, e.clientY);
        
        // Clear mouse moving flag after delay
        clearTimeout(window.mouseTimer);
        window.mouseTimer = setTimeout(() => {
            isMouseMoving = false;
        }, 100);
    });
}

function createMouseTrail(x, y) {
    const trail = document.createElement('div');
    trail.className = 'mouse-trail';
    trail.style.left = x + 'px';
    trail.style.top = y + 'px';
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 500);
}

// Floating Elements
function setupFloatingElements() {
    const floatingElements = document.querySelectorAll('.logo, .game-icon, .stat-icon, .feature-icon');
    
    floatingElements.forEach((element, index) => {
        const amplitude = 5 + (index % 3) * 2;
        const frequency = 0.02 + (index % 4) * 0.01;
        let time = 0;
        
        const animate = () => {
            time += frequency;
            const y = Math.sin(time) * amplitude;
            const x = Math.cos(time * 0.5) * (amplitude * 0.5);
            
            element.style.transform = `translate(${x}px, ${y}px)`;
            requestAnimationFrame(animate);
        };
        
        // Start animation with random delay
        setTimeout(animate, index * 200);
    });
}

// Text Animations
function setupTextAnimations() {
    const textElements = document.querySelectorAll('.main-title, .section-title, .cta-title');
    
    textElements.forEach(element => {
        const text = element.textContent;
        element.innerHTML = '';
        
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.animationDelay = `${index * 0.1}s`;
            span.classList.add('char-animation');
            element.appendChild(span);
        });
    });
}

// Card Animations
function setupCardAnimations() {
    const cards = document.querySelectorAll('.game-card, .stat-card, .footer-feature');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.animation = 'cardHover 0.3s ease-out forwards';
            
            // Add glow effect to nearby cards
            const nearbyCards = Array.from(cards).filter(c => c !== card);
            nearbyCards.forEach(nearbyCard => {
                const rect1 = card.getBoundingClientRect();
                const rect2 = nearbyCard.getBoundingClientRect();
                const distance = Math.sqrt(
                    Math.pow(rect1.left - rect2.left, 2) + 
                    Math.pow(rect1.top - rect2.top, 2)
                );
                
                if (distance < 300) {
                    nearbyCard.style.filter = 'brightness(1.1)';
                }
            });
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.animation = 'cardLeave 0.3s ease-out forwards';
            
            // Remove glow effect from nearby cards
            cards.forEach(c => {
                c.style.filter = 'brightness(1)';
            });
        });
    });
}

// Background Animations
function setupBackgroundAnimations() {
    // Animated gradient background
    const header = document.querySelector('.header');
    if (header) {
        let hue = 0;
        setInterval(() => {
            hue = (hue + 1) % 360;
            header.style.background = `linear-gradient(135deg, 
                hsl(${hue}, 70%, 20%) 0%, 
                hsl(${(hue + 60) % 360}, 70%, 25%) 50%, 
                hsl(${(hue + 120) % 360}, 70%, 30%) 100%)`;
        }, 100);
    }
    
    // Floating shapes
    createFloatingShapes();
}

function createFloatingShapes() {
    const shapesContainer = document.createElement('div');
    shapesContainer.className = 'floating-shapes';
    shapesContainer.style.position = 'fixed';
    shapesContainer.style.top = '0';
    shapesContainer.style.left = '0';
    shapesContainer.style.width = '100%';
    shapesContainer.style.height = '100%';
    shapesContainer.style.pointerEvents = 'none';
    shapesContainer.style.zIndex = '-1';
    
    document.body.appendChild(shapesContainer);
    
    for (let i = 0; i < 10; i++) {
        const shape = document.createElement('div');
        const size = Math.random() * 100 + 50;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        
        shape.style.position = 'absolute';
        shape.style.width = size + 'px';
        shape.style.height = size + 'px';
        shape.style.left = x + 'px';
        shape.style.top = y + 'px';
        shape.style.borderRadius = '50%';
        shape.style.background = `linear-gradient(45deg, 
            rgba(99, 102, 241, 0.1), 
            rgba(139, 92, 246, 0.1))`;
        shape.style.animation = `floatingShape ${10 + Math.random() * 10}s ease-in-out infinite`;
        shape.style.animationDelay = `${Math.random() * 5}s`;
        
        shapesContainer.appendChild(shape);
    }
}

// Sound Effects (optional - can be enabled if audio files are available)
function setupSoundEffects() {
    // Placeholder for sound effects
    // Can be implemented with Web Audio API or audio elements
    
    const buttons = document.querySelectorAll('button, .nav-link');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Play click sound
            playSound('click');
        });
        
        button.addEventListener('mouseenter', () => {
            // Play hover sound
            playSound('hover');
        });
    });
}

function playSound(type) {
    // Placeholder for sound playing
    // Implementation would depend on available audio files
    console.log(`Playing ${type} sound`);
}

// Game Navigation
function goToGame(gameId) {
    // Add exit animation to current page
    document.body.style.animation = 'pageExit 0.5s ease-out forwards';
    
    setTimeout(() => {
        window.location.href = `games/${gameId}.html`;
    }, 500);
}

// Load Games Data
function loadGamesData() {
    // Simulate loading games data
    gamesData = {
        'fc-mobile': { name: 'FC Mobile', minPrice: 35, maxPrice: 5350 },
        'fc-points': { name: 'FC Points', minPrice: 35, maxPrice: 5490 },
        'pes': { name: 'PES', minPrice: 70, maxPrice: 4350 },
        'pubg': { name: 'PUBG Mobile', minPrice: 60, maxPrice: 8100 },
        'tiktok': { name: 'TikTok', minPrice: 55, maxPrice: 28850 },
        'free-fire': { name: 'Free Fire', minPrice: 40, maxPrice: 4400 },
        'free-fire-id': { name: 'Free Fire ID', minPrice: 60, maxPrice: 4400 },
        'roblox': { name: 'Roblox', minPrice: 55, maxPrice: 4900 }
    };
    
    // Update price displays with animation
    updatePriceDisplays();
}

function updatePriceDisplays() {
    Object.keys(gamesData).forEach(gameId => {
        const gameCard = document.querySelector(`[data-game="${gameId}"]`);
        if (gameCard) {
            const priceRange = gameCard.querySelector('.price-range');
            if (priceRange) {
                const game = gamesData[gameId];
                animateText(priceRange, `من ${game.minPrice}ج إلى ${game.maxPrice}ج`);
            }
        }
    });
}

function animateText(element, newText) {
    element.style.animation = 'textSlideOut 0.3s ease-out forwards';
    setTimeout(() => {
        element.textContent = newText;
        element.style.animation = 'textSlideIn 0.3s ease-out forwards';
    }, 300);
}

// Utility Functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Performance optimization
const debouncedScroll = debounce(() => {
    // Scroll-based animations
}, 16);

const throttledMouseMove = throttle((e) => {
    // Mouse-based animations
}, 16);

window.addEventListener('scroll', debouncedScroll);
document.addEventListener('mousemove', throttledMouseMove);

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
});

// Add additional CSS animations via JavaScript
const additionalStyles = `
    @keyframes textSlideOut {
        to { transform: translateY(-20px); opacity: 0; }
    }
    
    @keyframes textSlideIn {
        from { transform: translateY(20px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    
    @keyframes textFadeOut {
        to { opacity: 0; }
    }
    
    @keyframes textFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes navLinkHover {
        to { transform: translateY(-3px) scale(1.05); }
    }
    
    @keyframes navLinkLeave {
        to { transform: translateY(0) scale(1); }
    }
    
    @keyframes buttonHover {
        to { transform: translateY(-2px) scale(1.05); }
    }
    
    @keyframes buttonLeave {
        to { transform: translateY(0) scale(1); }
    }
    
    @keyframes cardHover {
        to { transform: translateY(-10px) scale(1.02); }
    }
    
    @keyframes cardLeave {
        to { transform: translateY(0) scale(1); }
    }
    
    @keyframes focusGlow {
        to { box-shadow: 0 0 20px rgba(99, 102, 241, 0.5); }
    }
    
    @keyframes imageLoad {
        from { opacity: 0; transform: scale(0.8); }
        to { opacity: 1; transform: scale(1); }
    }
    
    @keyframes pageExit {
        to { opacity: 0; transform: scale(0.95); }
    }
    
    @keyframes slideOutRight {
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes floatingShape {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        25% { transform: translateY(-20px) rotate(90deg); }
        50% { transform: translateY(0px) rotate(180deg); }
        75% { transform: translateY(20px) rotate(270deg); }
    }
    
    @keyframes charAnimation {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .char-animation {
        display: inline-block;
        animation: charAnimation 0.5s ease-out forwards;
    }
    
    .mouse-trail {
        position: fixed;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, rgba(99, 102, 241, 0.8), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: trailFade 0.5s ease-out forwards;
    }
    
    @keyframes trailFade {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0); }
    }
    
    .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        animation: rippleAnimation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleAnimation {
        from { transform: scale(0); opacity: 1; }
        to { transform: scale(2); opacity: 0; }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);


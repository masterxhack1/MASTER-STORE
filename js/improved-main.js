// MASTER STORE - Improved JavaScript Functions - Version 3.0

// Global variables
let gamesData = {};
let isLoading = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Main initialization function
function initializeApp() {
    // Show loading screen
    showLoadingScreen();
    
    // Initialize all components after a short delay
    setTimeout(() => {
        initializeComponents();
        hideLoadingScreen();
    }, 2000);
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
    loadGamesData();
}

// Loading screen functions
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.remove('hidden');
    }
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

// Enhanced navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const nav = document.getElementById('mainNav');
    
    // Sticky navigation
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        updateActiveNavLink();
    });
    
    // Navigation click handlers
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    smoothScrollTo(target);
                }
                
                // Update active state
                updateNavActiveState(this);
            }
        });
    });
}

// Smooth scroll function
function smoothScrollTo(target) {
    const offsetTop = target.offsetTop - 80; // Account for fixed nav
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
}

// Update active navigation link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id], main[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Update navigation active state
function updateNavActiveState(activeLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

// Enhanced scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Trigger counter animation for stat cards
                if (entry.target.classList.contains('stat-card')) {
                    animateCounter(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    const animatableElements = document.querySelectorAll('.game-card, .stat-card, .security-card, .cta-card, .footer-feature');
    animatableElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Counter animation for statistics
function animateCounter(statCard) {
    const numberElement = statCard.querySelector('.stat-number');
    if (!numberElement) return;
    
    const target = parseInt(numberElement.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        numberElement.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Enhanced button effects
function setupButtonEffects() {
    const buttons = document.querySelectorAll('.view-packages-btn, .facebook-link, .join-btn, .feature-badge');
    
    buttons.forEach(button => {
        // Hover effects
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Click effects
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(0) scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        // Focus effects for accessibility
        button.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--primary-red)';
            this.style.outlineOffset = '2px';
        });
        
        button.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Enhanced particle system
function setupParticles() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(255,255,255,${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            pointer-events: none;
            animation: float ${Math.random() * 6 + 4}s infinite ease-in-out;
            animation-delay: ${Math.random() * 2}s;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: 1;
        `;
        header.appendChild(particle);
    }
    
    // Add particle animation styles
    if (!document.getElementById('particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0px) rotate(0deg);
                    opacity: 0.6;
                }
                25% {
                    transform: translateY(-20px) rotate(90deg);
                    opacity: 1;
                }
                50% {
                    transform: translateY(-40px) rotate(180deg);
                    opacity: 0.8;
                }
                75% {
                    transform: translateY(-20px) rotate(270deg);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Enhanced ripple effects
function setupRippleEffects() {
    const rippleElements = document.querySelectorAll('.game-card, .feature-badge, .whatsapp-group, .stat-card');
    
    rippleElements.forEach(element => {
        element.addEventListener('click', function(e) {
            createRipple(e, this);
        });
    });
}

// Create ripple effect
function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255,255,255,0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        if (element.contains(ripple)) {
            ripple.remove();
        }
    }, 600);
    
    // Add ripple animation if not exists
    if (!document.getElementById('ripple-animation')) {
        const style = document.createElement('style');
        style.id = 'ripple-animation';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Enhanced parallax effect
function setupParallax() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const headerBg = document.querySelector('.header-bg');
        
        if (headerBg) {
            headerBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        ticking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// Enhanced counter animations
function setupCounterAnimations() {
    const counters = document.querySelectorAll('.price-range');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animatePriceCounter(entry.target);
                entry.target.classList.add('counted');
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// Animate price counters
function animatePriceCounter(element) {
    const text = element.textContent;
    const numbers = text.match(/\d+/g);
    
    if (numbers && numbers.length >= 2) {
        const startValue = parseInt(numbers[0]);
        const endValue = parseInt(numbers[1]);
        
        let currentStart = 0;
        let currentEnd = 0;
        
        const duration = 1500;
        const startTime = Date.now();
        
        function animate() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            currentStart = Math.floor(startValue * progress);
            currentEnd = Math.floor(endValue * progress);
            
            element.textContent = text.replace(/\d+/g, (match, index) => {
                return index === 0 ? currentStart : currentEnd;
            });
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = text;
            }
        }
        
        animate();
    }
}

// Enhanced security post management
function setupSecurityPost() {
    const securityPost = document.getElementById('securityPost');
    const wasClosed = localStorage.getItem('securityPostClosed');
    
    if (securityPost && wasClosed !== 'true') {
        // Show after 3 seconds
        setTimeout(() => {
            securityPost.classList.add('show');
        }, 3000);
        
        // Auto-hide after 15 seconds if user doesn't interact
        setTimeout(() => {
            if (securityPost && !securityPost.classList.contains('hidden')) {
                closeSecurityPost();
            }
        }, 18000);
    }
}

// Close security post
function closeSecurityPost() {
    const securityPost = document.getElementById('securityPost');
    if (securityPost) {
        securityPost.classList.add('hidden');
        securityPost.classList.remove('show');
        
        // Store in localStorage
        localStorage.setItem('securityPostClosed', 'true');
        
        // Remove from DOM after animation
        setTimeout(() => {
            securityPost.style.display = 'none';
        }, 300);
    }
}

// Intersection Observer for performance
function setupIntersectionObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => observer.observe(section));
}

// Enhanced keyboard navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Enter or Space on focusable elements
        if (e.key === 'Enter' || e.key === ' ') {
            const focused = document.activeElement;
            if (focused.classList.contains('game-card') || 
                focused.classList.contains('view-packages-btn') ||
                focused.tagName === 'BUTTON') {
                e.preventDefault();
                focused.click();
            }
        }
        
        // ESC to close security post
        if (e.key === 'Escape') {
            closeSecurityPost();
        }
        
        // Arrow keys for navigation
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            const gameCards = document.querySelectorAll('.game-card');
            const currentIndex = Array.from(gameCards).indexOf(document.activeElement);
            
            if (currentIndex !== -1) {
                e.preventDefault();
                let nextIndex;
                
                if (e.key === 'ArrowDown') {
                    nextIndex = (currentIndex + 1) % gameCards.length;
                } else {
                    nextIndex = (currentIndex - 1 + gameCards.length) % gameCards.length;
                }
                
                gameCards[nextIndex].focus();
            }
        }
    });
    
    // Make game cards focusable
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach((card, index) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `عرض باقات ${card.querySelector('.game-title').textContent}`);
    });
}

// Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Load games data (for admin panel integration)
function loadGamesData() {
    // This will be connected to the admin panel later
    gamesData = {
        'fc-mobile': {
            name: 'FC Mobile',
            icon: '🎮',
            description: 'شحن بـ ID',
            priceRange: 'من 35ج إلى 5350ج',
            packages: []
        },
        'fc-points': {
            name: 'FC بوينت',
            icon: '💚',
            description: 'الأخضر',
            priceRange: 'من 35ج إلى 5490ج',
            packages: []
        },
        // Add other games...
    };
}

// Enhanced game navigation
function goToGame(gameId) {
    if (isLoading) return;
    
    isLoading = true;
    showNavigationAnimation();
    
    // Add analytics tracking
    trackEvent('game_click', {
        game_id: gameId,
        game_name: gamesData[gameId]?.name || gameId,
        timestamp: new Date().toISOString()
    });
    
    // Navigate after animation
    setTimeout(() => {
        window.location.href = `games/${gameId}.html`;
        isLoading = false;
    }, 500);
}

// Enhanced navigation animation
function showNavigationAnimation() {
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div class="loading-spinner"></div>
        <span>🎮 جاري التحميل...</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--gradient-primary);
        color: var(--primary-text);
        padding: 1.5rem 2rem;
        border-radius: var(--radius-lg);
        font-weight: 600;
        z-index: 10001;
        box-shadow: var(--shadow-xl);
        font-family: 'Cairo', sans-serif;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 800);
    
    // Add animation styles
    if (!document.getElementById('navigation-animations')) {
        const style = document.createElement('style');
        style.id = 'navigation-animations';
        style.textContent = `
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.8);
                }
                to {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
            }
            
            @keyframes slideOut {
                from {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
                to {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Enhanced purchase function
function buyPackage(gameName, packageAmount, price) {
    // Create the WhatsApp message
    const message = `مرحباً، أريد شراء باقة ${packageAmount} من ${gameName} بسعر ${price}`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/201092376753?text=${encodedMessage}`;
    
    // Track purchase attempt
    trackEvent('purchase_click', {
        game: gameName,
        package: packageAmount,
        price: price,
        timestamp: new Date().toISOString()
    });
    
    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');
    
    // Show purchase feedback
    showPurchaseAnimation();
}

// Enhanced purchase animation
function showPurchaseAnimation() {
    const notification = document.createElement('div');
    notification.innerHTML = '✅ تم توجيهك لواتساب للشراء!';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--gradient-primary);
        color: var(--primary-text);
        padding: 1rem 2rem;
        border-radius: var(--radius-lg);
        font-weight: 600;
        z-index: 10000;
        box-shadow: var(--shadow-xl);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-family: 'Cairo', sans-serif;
        border: 1px solid rgba(255,255,255,0.2);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Analytics tracking function
function trackEvent(eventName, eventData) {
    // Store analytics data locally for now
    const analytics = JSON.parse(localStorage.getItem('masterstore_analytics') || '[]');
    analytics.push({
        event: eventName,
        data: eventData,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href
    });
    
    // Keep only last 100 events
    if (analytics.length > 100) {
        analytics.splice(0, analytics.length - 100);
    }
    
    localStorage.setItem('masterstore_analytics', JSON.stringify(analytics));
    
    // In a real implementation, this would send to analytics service
    console.log('Analytics Event:', eventName, eventData);
}

// Performance monitoring
function monitorPerformance() {
    // Monitor page load time
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        trackEvent('page_load', {
            load_time: loadTime,
            page: window.location.pathname
        });
    });
    
    // Monitor scroll depth
    let maxScrollDepth = 0;
    window.addEventListener('scroll', () => {
        const scrollDepth = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollDepth > maxScrollDepth) {
            maxScrollDepth = scrollDepth;
            if (maxScrollDepth % 25 === 0) { // Track at 25%, 50%, 75%, 100%
                trackEvent('scroll_depth', {
                    depth: maxScrollDepth,
                    page: window.location.pathname
                });
            }
        }
    });
}

// Error handling
window.addEventListener('error', (e) => {
    trackEvent('javascript_error', {
        message: e.message,
        filename: e.filename,
        lineno: e.lineno,
        colno: e.colno,
        stack: e.error?.stack
    });
});

// Initialize performance monitoring
monitorPerformance();

// Service Worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for global access
window.goToGame = goToGame;
window.buyPackage = buyPackage;
window.closeSecurityPost = closeSecurityPost;


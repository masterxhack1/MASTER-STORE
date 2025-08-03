// MASTER STORE JavaScript Functions - Version 2.0

// Function to navigate to game page
function goToGame(gameId) {
    // Add click animation
    showNavigationAnimation();
    
    // Navigate to game page after animation
    setTimeout(() => {
        window.location.href = `games/${gameId}.html`;
    }, 300);
}

// Function to show navigation animation
function showNavigationAnimation() {
    const notification = document.createElement('div');
    notification.innerHTML = '🎮 جاري التحميل...';
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(45deg, #4ecdc4, #45b7d1);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        font-weight: 600;
        z-index: 10001;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        font-family: 'Cairo', sans-serif;
        animation: pulse 0.5s ease-in-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        document.body.removeChild(notification);
    }, 500);
}

// Function to generate WhatsApp link and open it
function buyPackage(gameName, packageAmount, price) {
    // Create the WhatsApp message
    const message = `مرحباً، أريد شراء باقة ${packageAmount} من ${gameName} بسعر ${price}`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL (you can replace with actual phone number)
    const whatsappURL = `https://wa.me/201092376753?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');
    
    // Add some visual feedback
    showPurchaseAnimation();
    
    // Track purchase event
    trackEvent('purchase_click', {
        game: gameName,
        package: packageAmount,
        price: price
    });
}

// Function to show purchase animation
function showPurchaseAnimation() {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.innerHTML = '✅ تم توجيهك لواتساب للشراء!';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(45deg, #4ecdc4, #45b7d1);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        font-weight: 600;
        z-index: 10000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-family: 'Cairo', sans-serif;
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
    }, 3000);
}

// Function to close security post
function closeSecurityPost() {
    const securityPost = document.getElementById('securityPost');
    if (securityPost) {
        securityPost.classList.add('hidden');
        
        // Store in localStorage that user closed it
        localStorage.setItem('securityPostClosed', 'true');
        
        // Remove from DOM after animation
        setTimeout(() => {
            securityPost.style.display = 'none';
        }, 300);
    }
}

// Function to show security post if not closed
function showSecurityPost() {
    const securityPost = document.getElementById('securityPost');
    const wasClosed = localStorage.getItem('securityPostClosed');
    
    if (securityPost && wasClosed !== 'true') {
        // Show after 2 seconds
        setTimeout(() => {
            securityPost.style.display = 'block';
        }, 2000);
        
        // Auto-hide after 10 seconds if user doesn't interact
        setTimeout(() => {
            if (securityPost && !securityPost.classList.contains('hidden')) {
                closeSecurityPost();
            }
        }, 12000);
    }
}

// Smooth scrolling for internal links
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add scroll animations
function addScrollAnimations() {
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

    // Observe all game cards and package cards
    const cards = document.querySelectorAll('.game-card, .package-card, .step');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Add hover effects to buttons
function addButtonEffects() {
    const buttons = document.querySelectorAll('.buy-btn, .view-packages-btn, .back-btn, .facebook-link');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(0) scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
    });
}

// Add particle effect to header
function createParticles() {
    const header = document.querySelector('.header, .game-header');
    if (!header) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: rgba(255,255,255,0.6);
            border-radius: 50%;
            pointer-events: none;
            animation: float ${3 + Math.random() * 4}s infinite ease-in-out;
            animation-delay: ${Math.random() * 2}s;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: 1;
        `;
        header.appendChild(particle);
    }
    
    // Add CSS animation for particles
    if (!document.getElementById('particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes float {
                0%, 100% {
                    transform: translateY(0px) rotate(0deg);
                    opacity: 0.6;
                }
                50% {
                    transform: translateY(-20px) rotate(180deg);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Add loading screen
function addLoadingScreen() {
    // Only add loading screen on first visit
    if (sessionStorage.getItem('visited')) return;
    
    const loader = document.createElement('div');
    loader.id = 'loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">
                <img src="${getLogoPath()}" alt="MASTER STORE" style="width: 100px; height: 100px; border-radius: 20px; margin-bottom: 1rem;">
            </div>
            <div class="loader-title">MASTER STORE</div>
            <div class="loader-spinner"></div>
            <div class="loader-text">جاري التحميل...</div>
        </div>
    `;
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .loader-content {
            text-align: center;
            color: white;
            font-family: 'Cairo', sans-serif;
        }
        .loader-title {
            font-size: 2.5rem;
            font-weight: 900;
            margin-bottom: 2rem;
            background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        .loader-spinner {
            width: 50px;
            height: 50px;
            border: 3px solid rgba(255,255,255,0.3);
            border-top: 3px solid #4ecdc4;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 1rem;
        }
        .loader-text {
            font-size: 1.2rem;
            opacity: 0.8;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(loader);
    
    // Remove loader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (document.body.contains(loader)) {
                    document.body.removeChild(loader);
                }
                sessionStorage.setItem('visited', 'true');
            }, 500);
        }, 1500);
    });
}

// Get logo path based on current page location
function getLogoPath() {
    const path = window.location.pathname;
    if (path.includes('/games/')) {
        return '../images/logo.png';
    }
    return 'images/logo.png';
}

// Add click ripple effect
function addRippleEffect() {
    const buttons = document.querySelectorAll('button, .feature-badge, .whatsapp-group, .game-card');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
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
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (this.contains(ripple)) {
                    ripple.remove();
                }
            }, 600);
        });
    });
    
    // Add ripple animation
    if (!document.getElementById('ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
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

// Add parallax effect to header
function addParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const headerBg = document.querySelector('.header-bg, .game-header::before');
        if (headerBg) {
            headerBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Add counter animation for prices
function addCounterAnimation() {
    const prices = document.querySelectorAll('.package-price, .price-range');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const price = entry.target;
                const text = price.textContent;
                const numbers = text.match(/\d+/g);
                
                if (numbers && numbers.length > 0) {
                    const finalValue = parseInt(numbers[0]);
                    let currentValue = 0;
                    const increment = Math.max(1, finalValue / 30);
                    
                    const counter = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= finalValue) {
                            price.textContent = text;
                            clearInterval(counter);
                        } else {
                            price.textContent = text.replace(numbers[0], Math.floor(currentValue));
                        }
                    }, 50);
                    
                    price.classList.add('counted');
                }
                
                observer.unobserve(price);
            }
        });
    });
    
    prices.forEach(price => observer.observe(price));
}

// Navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
                
                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Update active nav on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id], main[id]');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add loading screen
    addLoadingScreen();
    
    // Show security post
    showSecurityPost();
    
    // Initialize all effects after a short delay
    setTimeout(() => {
        addScrollAnimations();
        addButtonEffects();
        createParticles();
        addRippleEffect();
        addParallaxEffect();
        addCounterAnimation();
        setupNavigation();
    }, 100);
});

// Add smooth scroll behavior for the entire page
document.documentElement.style.scrollBehavior = 'smooth';

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.tagName === 'BUTTON' || e.target.classList.contains('game-card')) {
            e.preventDefault();
            e.target.click();
        }
    }
    
    // ESC key to close security post
    if (e.key === 'Escape') {
        closeSecurityPost();
    }
});

// Add touch support for mobile devices
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - scroll down
            window.scrollBy(0, 200);
        } else {
            // Swipe down - scroll up
            window.scrollBy(0, -200);
        }
    }
}

// Add performance optimization
function optimizePerformance() {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(() => {
            // Scroll-based animations here
        }, 10);
    });
}

// Initialize performance optimizations
optimizePerformance();

// Add error handling
window.addEventListener('error', function(e) {
    console.log('خطأ في الموقع:', e.error);
});

// Add analytics tracking (placeholder)
function trackEvent(eventName, eventData) {
    console.log('تتبع الحدث:', eventName, eventData);
    // Here you can add actual analytics code like Google Analytics
    
    // Store in localStorage for basic analytics
    const analytics = JSON.parse(localStorage.getItem('masterStoreAnalytics') || '[]');
    analytics.push({
        event: eventName,
        data: eventData,
        timestamp: new Date().toISOString()
    });
    localStorage.setItem('masterStoreAnalytics', JSON.stringify(analytics.slice(-100))); // Keep last 100 events
}

// Track page views
trackEvent('page_view', {
    page: window.location.pathname,
    title: document.title,
    referrer: document.referrer
});

// Add service worker for offline functionality (basic)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Register service worker if available
        // navigator.serviceWorker.register('/sw.js');
    });
}

console.log('🎮 MASTER STORE V2 - موقع شحن الألعاب والتطبيقات جاهز! 🎮');


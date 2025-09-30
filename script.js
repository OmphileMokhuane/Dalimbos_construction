// Mobile menu toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-link');
const body = document.body;

// Toggle mobile menu
if (mobileMenuBtn && nav) {
    mobileMenuBtn.addEventListener('click', () => {
        const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        
        mobileMenuBtn.classList.toggle('active');
        nav.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
    });
}

// Close menu when clicking a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        nav.classList.remove('active');
        body.classList.remove('menu-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (nav && nav.classList.contains('active')) {
        if (!nav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            mobileMenuBtn.classList.remove('active');
            nav.classList.remove('active');
            body.classList.remove('menu-open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
    }
});

// Close menu on ESC key press
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav && nav.classList.contains('active')) {
        mobileMenuBtn.classList.remove('active');
        nav.classList.remove('active');
        body.classList.remove('menu-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
});

// Navbar scroll effect
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (navbar) {
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    lastScrollTop = scrollTop;
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }
        
        const target = document.querySelector(targetId);
        
        if (target) {
            const navbarHeight = navbar ? navbar.offsetHeight : 80;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Active section highlighting in navigation
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-section');
            } else {
                navLink.classList.remove('active-section');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// Service Card Expansion Feature
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    const expandBtn = card.querySelector('.expand-btn');
    const details = card.querySelector('.service-details');
    const expandIcon = card.querySelector('.expand-icon');
    const expandText = card.querySelector('.expand-text');
    
    if (expandBtn && details) {
        expandBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Close all other cards
            serviceCards.forEach(otherCard => {
                if (otherCard !== card && otherCard.classList.contains('expanded')) {
                    const otherDetails = otherCard.querySelector('.service-details');
                    const otherIcon = otherCard.querySelector('.expand-icon');
                    const otherText = otherCard.querySelector('.expand-text');
                    
                    otherCard.classList.remove('expanded');
                    if (otherDetails) {
                        otherDetails.style.maxHeight = '0';
                    }
                    if (otherIcon) {
                        otherIcon.textContent = '+';
                    }
                    if (otherText) {
                        otherText.textContent = 'Learn More';
                    }
                }
            });
            
            // Toggle current card
            const isExpanded = card.classList.contains('expanded');
            
            if (isExpanded) {
                card.classList.remove('expanded');
                details.style.maxHeight = '0';
                expandIcon.textContent = '+';
                expandText.textContent = 'Learn More';
            } else {
                card.classList.add('expanded');
                details.style.maxHeight = details.scrollHeight + 'px';
                expandIcon.textContent = '−';
                expandText.textContent = 'Show Less';
                
                // Smooth scroll to card if needed
                setTimeout(() => {
                    const cardTop = card.getBoundingClientRect().top + window.pageYOffset;
                    const navbarHeight = navbar ? navbar.offsetHeight : 80;
                    const offset = 20;
                    
                    window.scrollTo({
                        top: cardTop - navbarHeight - offset,
                        behavior: 'smooth'
                    });
                }, 300);
            }
        });
        
        // Allow card click to expand (excluding button clicks)
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.expand-btn')) {
                expandBtn.click();
            }
        });
    }
});

// Contact form handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(contactForm);

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        })
        .then(response => {
            if (response.ok) {
                showNotification('Thank you! Your message has been sent successfully.', 'success');
                contactForm.reset();
            } else {
                showNotification('Sorry, something went wrong. Please try again.', 'error');
            }
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
        })
        .catch(error => {
            showNotification('Network error. Please try again later.', 'error');
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
        font-size: 1rem;
    `;
    
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card').forEach(card => {
    card.classList.add('fade-in-element');
    observer.observe(card);
});

// Add CSS for fade-in animation
if (!document.querySelector('#fade-in-styles')) {
    const fadeInStyles = document.createElement('style');
    fadeInStyles.id = 'fade-in-styles';
    fadeInStyles.textContent = `
        .fade-in-element {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .fade-in-visible {
            opacity: 1;
            transform: translateY(0);
        }
        .active-section {
            color: #ff6b35 !important;
        }
    `;
    document.head.appendChild(fadeInStyles);
}

// Form input animations
const formControls = document.querySelectorAll('.form-control');

formControls.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
        
        if (this.value.trim() !== '') {
            this.parentElement.classList.add('filled');
        } else {
            this.parentElement.classList.remove('filled');
        }
    });
});

// Performance optimization: Debounce scroll events
function debounce(func, wait = 10) {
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

// Apply debounce to scroll handlers
window.addEventListener('scroll', debounce(highlightNavigation, 10));

// Loading performance tracking
window.addEventListener('load', function() {
    console.log('Page fully loaded');
    
    if ('performance' in window && 'timing' in window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    }
});

// Handle viewport resize
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 900 && nav && nav.classList.contains('active')) {
            mobileMenuBtn.classList.remove('active');
            nav.classList.remove('active');
            body.classList.remove('menu-open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
        
        // Recalculate expanded card heights
        document.querySelectorAll('.service-card.expanded .service-details').forEach(details => {
            details.style.maxHeight = details.scrollHeight + 'px';
        });
    }, 250);
});

// Prevent form resubmission on page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

console.log('Da Limbos Construction - Website loaded successfully! 🏗️');
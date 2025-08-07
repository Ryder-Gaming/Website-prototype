// Category-based scroll animation
const sections = ['hero', 'features', 'performance', 'pricing', 'download'];
let currentSection = 0;
let pricingAnimated = false;

function updatePhoneRotation() {
    const phoneContainer = document.getElementById('phoneContainer');
    const slant1 = document.getElementById('slant1');
    const slant2 = document.getElementById('slant2');
    const slant3 = document.getElementById('slant3');
    const screens = document.querySelectorAll('.screen');
    
    const rotY = currentSection * 15;
    const rotX = currentSection * 8;
    const rotZ = Math.sin(currentSection * 0.5) * 5;
    
    phoneContainer.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) rotateZ(${rotZ}deg)`;
    
    slant1.style.transform = `rotateZ(${15 + rotY * 0.6}deg) rotateY(${-20 + rotY * 1.2}deg) rotateX(${rotX * 0.8}deg)`;
    slant2.style.transform = `rotateZ(${-25 - rotY * 0.4}deg) rotateY(${30 + rotY * 0.9}deg) rotateX(${rotX * 1.1}deg)`;
    slant3.style.transform = `rotateZ(${35 + rotY * 0.7}deg) rotateY(${-15 + rotY * 1.0}deg) rotateX(${rotX * 0.7}deg)`;
    
    // Update phone screen content
    screens.forEach((screen, index) => {
        screen.classList.toggle('active', index === currentSection);
    });
}

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const windowHeight = window.innerHeight;
    
    // Update scroll animation
    const progress = (scrolled % windowHeight) / windowHeight;
    const x = 50 + Math.sin(progress * Math.PI * 2) * 20;
    const y = 50 + Math.cos(progress * Math.PI * 2) * 20;
    document.documentElement.style.setProperty('--x', x + '%');
    document.documentElement.style.setProperty('--y', y + '%');
    
    if (scrolled < windowHeight) {
        currentSection = 0;
    } else if (scrolled < windowHeight * 2) {
        currentSection = 1;
    } else if (scrolled < windowHeight * 3) {
        currentSection = 2;
    } else if (scrolled < windowHeight * 4) {
        currentSection = 3;
        // Trigger pricing animation
        if (!pricingAnimated) {
            setTimeout(() => {
                document.getElementById('freeCard').classList.add('animate-left');
                document.getElementById('ultimateCard').classList.add('animate-right');
                pricingAnimated = true;
            }, 300);
        }
    } else {
        currentSection = 4;
    }
    
    updatePhoneRotation();
});

// Sliding animations for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('slide-in');
        }
    });
}, observerOptions);

// Observe all feature cards and metrics
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.feature-card, .metric, .hero-text');
    elementsToAnimate.forEach(el => observer.observe(el));
});

// Install button functionality
function handleInstall() {
    const installBtn = document.getElementById('installBtn');
    const installBtnLarge = document.getElementById('installBtnLarge');
    const overlay = document.getElementById('installOverlay');
    const popup = overlay.querySelector('.install-popup');
    const progressFill = document.getElementById('progressFill');
    const installStatus = document.getElementById('installStatus');
    const installTimer = document.getElementById('installTimer');
    
    // Add rainbow glow to buttons
    installBtn.classList.add('rainbow-glow');
    if (installBtnLarge) installBtnLarge.classList.add('rainbow-glow');
    
    // Show overlay and popup
    overlay.classList.add('active');
    setTimeout(() => popup.classList.add('show'), 100);
    
    // Simulate installation process
    const steps = [
        { progress: 10, status: 'Downloading CreatFlow...', duration: 800 },
        { progress: 30, status: 'Verifying package...', duration: 600 },
        { progress: 50, status: 'Installing components...', duration: 1000 },
        { progress: 75, status: 'Setting up features...', duration: 700 },
        { progress: 90, status: 'Finalizing installation...', duration: 500 },
        { progress: 100, status: 'Installation complete!', duration: 800 }
    ];
    
    let currentStep = 0;
    
    function updateProgress() {
        if (currentStep < steps.length) {
            const step = steps[currentStep];
            progressFill.style.width = step.progress + '%';
            installStatus.textContent = step.status;
            installTimer.textContent = step.progress + '%';
            
            setTimeout(() => {
                currentStep++;
                updateProgress();
            }, step.duration);
        } else {
            // Installation complete
            setTimeout(() => {
                popup.classList.remove('show');
                setTimeout(() => {
                    overlay.classList.remove('active');
                    installBtn.classList.remove('rainbow-glow');
                    if (installBtnLarge) installBtnLarge.classList.remove('rainbow-glow');
                }, 500);
            }, 1500);
        }
    }
    
    updateProgress();
}

// Add event listeners to install buttons
document.getElementById('installBtn').addEventListener('click', handleInstall);
document.getElementById('installBtnLarge').addEventListener('click', handleInstall);

// PWA install prompt handling
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.deferredPrompt = e;
});

// Smooth scrolling for navigation links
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



// Add hover effects to cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Animate metrics on scroll
const animateMetrics = () => {
    const metrics = document.querySelectorAll('.metric-number');
    metrics.forEach(metric => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const finalValue = entry.target.textContent;
                    entry.target.textContent = '0';
                    
                    // Simple counter animation
                    let current = 0;
                    const increment = () => {
                        if (finalValue.includes('≤')) {
                            entry.target.textContent = finalValue;
                        } else if (finalValue.includes('%')) {
                            const target = parseInt(finalValue);
                            if (current < target) {
                                current += 1;
                                entry.target.textContent = current + '%+';
                                setTimeout(increment, 30);
                            }
                        } else {
                            entry.target.textContent = finalValue;
                        }
                    };
                    increment();
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(metric);
    });
};

// Initialize metric animations
document.addEventListener('DOMContentLoaded', animateMetrics);
// Configuration
const config = {
    totalSpots: 16,
    redirectUrl: 'https://chat.whatsapp.com/KFqJjl6V2pqG7rqmSGTfiL?mode=gi_t', // Link do grupo WhatsApp
    countdownMinutes: 120 // 2 horas
};

let spotsRemaining = config.totalSpots;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateSpots();
    startCountdown();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    const ctaButton = document.getElementById('ctaButton');
    const secondaryCtaButton = document.getElementById('secondaryCtaButton');
    const modalClose = document.getElementById('modalClose');
    const modal = document.getElementById('modal');

    ctaButton.addEventListener('click', handleCTAClick);
    secondaryCtaButton.addEventListener('click', handleCTAClick);
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// CTA Click Handler
function handleCTAClick() {
    // Decrease spots
    if (spotsRemaining > 0) {
        spotsRemaining--;
        updateSpots();
    }

    // Show modal
    showModal();

    // Redirect after delay
    setTimeout(() => {
        window.location.href = config.redirectUrl;
    }, 2000);

    // Track conversion
    trackConversion();
}

// Modal Functions
function showModal() {
    const modal = document.getElementById('modal');
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('active');
}

// Update Spots Display
function updateSpots() {
    const spotsCount = document.getElementById('spotsCount');
    spotsCount.textContent = `${spotsRemaining} VAGAS`;

    // Simulate removing spots periodically
    if (Math.random() > 0.7 && spotsRemaining > 5) {
        setTimeout(() => {
            spotsRemaining = Math.max(5, spotsRemaining - 1);
            updateSpots();
        }, Math.random() * 30000 + 10000); // 10-40 seconds
    }

    // Add urgency animation when low on spots
    const badge = document.querySelector('.urgency-badge');
    if (spotsRemaining <= 5) {
        badge.style.animation = 'pulse 1s ease-in-out infinite';
    }
}

// Countdown Timer
function startCountdown() {
    const countdownElement = document.getElementById('countdown');
    let remainingSeconds = config.countdownMinutes * 60;

    const updateCountdown = () => {
        const hours = Math.floor(remainingSeconds / 3600);
        const minutes = Math.floor((remainingSeconds % 3600) / 60);
        const seconds = remainingSeconds % 60;

        countdownElement.textContent = 
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        // Add urgency effect when time is running out
        if (remainingSeconds < 600) { // Less than 10 minutes
            countdownElement.style.color = '#FF6B6B';
            countdownElement.parentElement.parentElement.style.borderColor = '#FF6B6B';
        }

        remainingSeconds--;
        if (remainingSeconds < 0) {
            remainingSeconds = config.countdownMinutes * 60; // Reset
        }
    };

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Track Conversion
function trackConversion() {
    // Save conversion data
    const conversionData = {
        timestamp: new Date().toISOString(),
        page: window.location.href,
        userAgent: navigator.userAgent
    };

    // Store in localStorage
    let conversions = JSON.parse(localStorage.getItem('promoConversions')) || [];
    conversions.push(conversionData);
    localStorage.setItem('promoConversions', JSON.stringify(conversions));

    // Optional: Send to analytics service
    console.log('Conversion tracked:', conversionData);
}

// Smooth scroll to CTA when page loads
window.addEventListener('load', () => {
    // Highlight CTA button on load
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.style.animation = 'pulse 2s ease-in-out';
});

// Add scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.benefit-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Performance monitoring
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime, 'ms');
    });
}

// Add keyboard shortcut for accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        document.getElementById('ctaButton').click();
    }
});

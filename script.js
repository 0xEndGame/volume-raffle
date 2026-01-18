// Volume Calculator
const volumeInput = document.getElementById('volumeInput');
const ticketResult = document.getElementById('ticketResult');

function calculateTickets() {
    const volume = parseFloat(volumeInput.value) || 0;
    const tickets = Math.floor(volume / 100);
    ticketResult.textContent = tickets.toLocaleString();
}

volumeInput.addEventListener('input', calculateTickets);

// Initialize calculator
calculateTickets();

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        item.classList.toggle('active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.8)';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.step-card, .prize-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Parallax effect for orbs
window.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.gradient-orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 10;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        orb.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});

// Add hover effect to disabled button
const disabledBtn = document.querySelector('.btn-disabled');
if (disabledBtn) {
    disabledBtn.addEventListener('mouseenter', () => {
        disabledBtn.style.transform = 'scale(1.02)';
    });

    disabledBtn.addEventListener('mouseleave', () => {
        disabledBtn.style.transform = 'scale(1)';
    });
}

// Console easter egg
console.log('%c VolumeFarm ', 'background: linear-gradient(135deg, #9945FF, #14F195); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
console.log('%c Trade Volume. Win Big. ', 'color: #9945FF; font-size: 14px; font-style: italic;');
console.log('%c Launching Soon... ', 'color: #14F195; font-size: 12px;');

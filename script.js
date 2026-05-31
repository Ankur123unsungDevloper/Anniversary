/* ==========================================
   1. FLOATING HEARTS ANIMATION
============================================ */
const particlesContainer = document.getElementById('particles-js');
const heartIcons = ['❤️', '💕', '💗', '💖', '😍', '🥰'];

function createFloatingHeart() {
    // Create heart element
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerText = heartIcons[Math.floor(Math.random() * heartIcons.length)];
    
    // Random horizontal position
    heart.style.left = Math.random() * 100 + 'vw';
    
    // Random size
    const size = Math.random() * 15 + 15; // 15px - 30px
    heart.style.fontSize = size + 'px';
    
    // Random animation duration (6-12 seconds)
    const duration = Math.random() * 6 + 6;
    heart.style.animationDuration = duration + 's';
    
    // Add to container
    particlesContainer.appendChild(heart);
    
    // Remove after animation completes
    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Create hearts periodically
setInterval(createFloatingHeart, 1200);

/* ==========================================
   2. SCROLL REVEAL ANIMATION
============================================ */
const revealElements = document.querySelectorAll('.reveal');

function checkScroll() {
    const windowHeight = window.innerHeight;
    const revealPoint = 120;
    
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

// Listen for scroll event
window.addEventListener('scroll', checkScroll);
// Check initially on page load
checkScroll();

/* ==========================================
   3. NAVBAR SCROLL EFFECT
============================================ */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* ==========================================
   4. MOBILE MENU TOGGLE
============================================ */
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

/* ==========================================
   5. SMOOTH SCROLLING
============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offset = 80;
            const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ==========================================
   6. HERO IMAGE HOVER SOUND (Optional)
============================================ */
// Uncomment below if you have a hover sound file
// const heroImg = document.querySelector('.hero-img');
// heroImg.addEventListener('mouseenter', () => {
//     // Play subtle sound effect here if desired
// });
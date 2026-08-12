// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const section = document.querySelector(targetId);
        
        if (section) {
            section.scrollIntoView({
                behavior: 'smooth'
            });
        }
        
        // Close mobile menu on click
        const navUl = document.querySelector('nav ul');
        if (navUl.classList.contains('active')) {
            navUl.classList.remove('active');
        }
    });
});

// Mobile menu toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navUl = document.querySelector('nav ul');

if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        navUl.classList.toggle('active');
    });
}

// Header scrolled state
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Reveal sections when scrolling
const sections = document.querySelectorAll('.section');

const revealSection = () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const screenPosition = window.innerHeight * 0.85;

        if(sectionTop < screenPosition){
            section.classList.add('show');
        }
    });
};

window.addEventListener('scroll', revealSection);
// Trigger once on load
revealSection();

// Typing animation for hero title
const textArray = [
    "IT Undergraduate",
    "Full Stack Web Developer",
    "Tech Enthusiast"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typingEffect() {
    const element = document.querySelector(".typewriter-text");
    if (!element) return;
    
    let currentText = textArray[textIndex];
    
    if (isDeleting) {
        element.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        element.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex++;
        if (textIndex >= textArray.length) {
            textIndex = 0; // Loop back
        }
        typeSpeed = 500; // Pause before typing new word
    }
    
    setTimeout(typingEffect, typeSpeed);
}

// Run typing animation after page load
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(typingEffect, 1000); // Small delay before starting
});

// Add active navigation effect
window.addEventListener('scroll', () => {
    let current = "";
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    document.querySelectorAll("nav ul li a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

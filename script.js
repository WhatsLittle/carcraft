// Preferência de movimento reduzido (contador e carrossel)
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Avisa ao CSS que o JS está ativo
document.documentElement.classList.add('js');

//  Efeito do Header ao rolar a página (Scroll)
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

//  Menu Hambúrguer Responsivo (Mobile)
const menuToggle = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

function toggleMenu(open) {
    navMenu.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    toggleMenu(!isOpen);
});

const navLinks = document.querySelectorAll('#nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
        toggleMenu(false);
        menuToggle.focus();
    }
});

//  Efeito de Contador Animado
const counters = document.querySelectorAll('.counter');
const speed = 100;
const startCounting = (counter) => {
    if (prefersReducedMotion) {
        counter.innerText = counter.getAttribute('data-target');
        return;
    }

    const updateCount = () => {
        const target = parseInt(counter.getAttribute('data-target'));
        const count = parseInt(counter.innerText);
        const increment = Math.ceil(target / speed);
        if (count < target) {
            counter.innerText = count + increment;
            setTimeout(updateCount, 20);
        } else {
            counter.innerText = target;
        }
    };
    updateCount();
};

//  Efeito Scroll Reveal 
const revealSections = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.15 });

revealSections.forEach(section => revealObserver.observe(section));

// Contador integrado ao Observer
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounting(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// Lógica do Carrossel de Depoimentos
const carousel = document.querySelector('.carousel-container');
const track = document.getElementById('carousel-track');
const slides = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prev-btn');
const pauseBtn = document.getElementById('pause-btn');
const nextBtn = document.getElementById('next-btn');

let currentSlide = 0;
let autoplayTimer = null;
let pausedByUser = prefersReducedMotion;
let pausedByInteraction = false;

function showSlide(index) {
    slides[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

function startAutoplay() {
    clearInterval(autoplayTimer);

    if (pausedByUser || pausedByInteraction || document.hidden) {
        track.setAttribute('aria-live', 'polite');
        return;
    }

    track.setAttribute('aria-live', 'off');
    autoplayTimer = setInterval(() => showSlide(currentSlide + 1), 6000);
}

function updatePauseButton() {
    pauseBtn.setAttribute('aria-label', pausedByUser ? 'Retomar troca automática' : 'Pausar troca automática');
    pauseBtn.querySelector('span').textContent = pausedByUser ? '▷' : '❚❚';
}

function hasKeyboardFocus() {
    const focused = document.activeElement;
    return carousel.contains(focused) && focused.matches(':focus-visible');
}

prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
    startAutoplay();
});

nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
    startAutoplay();
});

pauseBtn.addEventListener('click', () => {
    pausedByUser = !pausedByUser;
    updatePauseButton();
    startAutoplay();
});

carousel.addEventListener('mouseenter', () => {
    pausedByInteraction = true;
    startAutoplay();
});

carousel.addEventListener('mouseleave', () => {
    pausedByInteraction = hasKeyboardFocus();
    startAutoplay();
});

carousel.addEventListener('focusin', () => {
    pausedByInteraction = hasKeyboardFocus() || carousel.matches(':hover');
    startAutoplay();
});

carousel.addEventListener('focusout', (event) => {
    if (!carousel.contains(event.relatedTarget)) {
        pausedByInteraction = carousel.matches(':hover');
        startAutoplay();
    }
});

document.addEventListener('visibilitychange', startAutoplay);

updatePauseButton();
startAutoplay();
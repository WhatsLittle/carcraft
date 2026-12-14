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
const slides = document.querySelectorAll('.testimonial-card');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
let currentSlide = 0;

function showSlide(index) {
    slides[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));

// Troca automática de slide a cada 5 segundos
setInterval(() => showSlide(currentSlide + 1), 5000);

//  Lógica do Accordion (FAQ)
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const answer = question.nextElementSibling;

        // Se o item já está ativo, fecha ele
        if (item.classList.contains('active')) {
            item.classList.remove('active');
            answer.style.maxHeight = null;
            question.querySelector('.faq-icon').innerText = '+';
        } else {

            // Apenas um FAQ ativo por vez
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                    otherItem.querySelector('.faq-icon').innerText = '+';
                }
            });

            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + "px"; 
            question.querySelector('.faq-icon').innerText = '−'; 
        }
    });
});

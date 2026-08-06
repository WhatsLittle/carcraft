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
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('open');
});

const navLinks = document.querySelectorAll('#nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('open');
    });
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


// Lógica do Aviso de Cookies (LGPD)
const cookieBox = document.getElementById('cookie-box');
const acceptBtn = document.getElementById('accept-cookies');

// Mostra a barra de cookies após 2 segundos se o usuário ainda não tiver aceitado
window.addEventListener('DOMContentLoaded', () => {
    const cookiesAccepted = localStorage.getItem('cookies-accepted');
    if (!cookiesAccepted) {
        setTimeout(() => {
            cookieBox.classList.add('show');
        }, 2000);
    }
});

// Salva a escolha do usuário no navegador e esconde o aviso
if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
        localStorage.setItem('cookies-accepted', 'true');
        if (cookieBox) cookieBox.classList.remove('show');
    });
}

// LÓGICA INTEGRADA DO WHATSAPP
const whatsappNumber = "5511999999999";

const whatsappLinks = document.querySelectorAll('.btn-whatsapp');

whatsappLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        
        const customMessage = link.getAttribute('data-mensagem');
        const encodedMessage = encodeURIComponent(customMessage);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
    });
});
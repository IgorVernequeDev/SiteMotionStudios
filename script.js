/* =====================================================
   MOTION STUDIOS
   SCRIPT.JS
===================================================== */


/* =========================
   MENU MOBILE
========================= */

const menuToggle = document.getElementById("menuToggle");

const nav = document.getElementById("nav");


menuToggle.addEventListener("click", () => {

    nav.classList.toggle("active");

});


/* Fecha o menu depois de clicar */

const navLinks = document.querySelectorAll(".nav a");


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});


/* =========================
   DEPOIMENTOS
========================= */

const testimonials = document.querySelectorAll(".testimonial");

const nextButton = document.getElementById("next");

const prevButton = document.getElementById("prev");


let currentTestimonial = 0;


function showTestimonial(index) {

    testimonials.forEach(testimonial => {

        testimonial.classList.remove("active");

    });


    testimonials[index].classList.add("active");

}


nextButton.addEventListener("click", () => {

    currentTestimonial++;

    if (currentTestimonial >= testimonials.length) {

        currentTestimonial = 0;

    }

    showTestimonial(currentTestimonial);

});


prevButton.addEventListener("click", () => {

    currentTestimonial--;

    if (currentTestimonial < 0) {

        currentTestimonial = testimonials.length - 1;

    }

    showTestimonial(currentTestimonial);

});


/* =========================
   AUTOPLAY DEPOIMENTOS
========================= */

setInterval(() => {

    currentTestimonial++;

    if (currentTestimonial >= testimonials.length) {

        currentTestimonial = 0;

    }

    showTestimonial(currentTestimonial);

}, 6000);


/* =========================
   FORMULÁRIO
========================= */

const form = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


form.addEventListener("submit", (event) => {

    event.preventDefault();


    formMessage.textContent =
        "Mensagem enviada! Obrigado por entrar em contato com a Motion Studios. ✦";


    form.reset();


    setTimeout(() => {

        formMessage.textContent = "";

    }, 5000);

});


/* =========================
   ANIMAÇÃO AO ROLAR
========================= */

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },

    {
        threshold: 0.12
    }

);


const animatedElements = document.querySelectorAll(
    ".service-card, .team-card, .portfolio-main, .mini-project, .about-text"
);


animatedElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(25px)";

    element.style.transition =
        "opacity 0.7s ease, transform 0.7s ease";

    observer.observe(element);

});


/* =========================
   CLASSE VISIBLE
========================= */

const animationStyle = document.createElement("style");

animationStyle.innerHTML = `

    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

`;

document.head.appendChild(animationStyle);

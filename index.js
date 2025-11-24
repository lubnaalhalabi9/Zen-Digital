const $ = (name) => {
    return document.querySelector(name);
}
const $$ = (name) => {
    return document.querySelectorAll(name);
}

// Scrol To Top

const topBtn = $(".top-btn")

window.addEventListener("scroll", () => {
    if(window.scrollY > 300) {
        topBtn.classList.add("active")
    } else {
        topBtn.classList.remove("active")
    }
})

topBtn.addEventListener("click", () => {
    window.scrollTo(0, 0);
})

// Home , Services Sections

const home = $("#home")
const services = $("#services")
const servicesLink = $("#services-link")
const homeLink = $("#home-link")
const homeLi = homeLink.parentElement;
const servicesLi = servicesLink.parentElement;

function showHome() {
    home.classList.remove("hide-home")
    services.classList.add("hide-services")
}

function showServices() {
    home.classList.add("hide-home")
    services.classList.remove("hide-services")
}

servicesLink.addEventListener("click", (e) => {
    e.preventDefault();
    showServices();
    servicesLi.classList.add("background-color")
    homeLi.classList.remove("background-color")
    window.scrollTo(0, 0);
})

homeLink.addEventListener("click", (e) => {
    e.preventDefault();
    showHome();
    homeLi.classList.add("background-color")
    servicesLi.classList.remove("background-color")
    window.scrollTo(0, 0);
})

// Alert Message

const form = $("#form")

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#name").value;   
    const email = $("#email").value;
    const service = $("#service").value;
    const message = $("#message").value;

    alert(`Thank you, ${name}! Your message has been received. We'll contact you at ${email} about ${service} services.`);

    form.reset();
})

// Delete Portfolio

const deleteButtons = $$(".delete")
const portfolioItems = $$(".portfolio")

deleteButtons.forEach((deleteBtn, index) => {
    deleteBtn.addEventListener("click", (e) => {
        e.preventDefault();
        portfolioItems[index].classList.add("delete");
    });
});

// Light , Dark Mode

const moon = $("#moon")
const sun = $("#sun")

function lightMode() {
    moon.classList.add("show-moon")
    moon.classList.remove("hide-moon")
    sun.classList.add("hide-sun")
    sun.classList.remove("show-sun")
    document.body.classList.remove("dark-mode"); 
}

function darkMode() {
    moon.classList.add("hide-moon")
    moon.classList.remove("show-moon")
    sun.classList.add("show-sun")
    sun.classList.remove("hide-sun")
    document.body.classList.add("dark-mode");
}

moon.addEventListener("click", (e) => {
    e.preventDefault();
    darkMode();
})

sun.addEventListener("click", (e) => {
    e.preventDefault();
    lightMode();
})

// Slider 

const slides = [
    {
        title:"Working with Zen Digital transformed our online presence. Our website traffic increased by 200% in just three months!",
        person:"- Sarah Johnson, Marketing Director"

    },
    {
        title:"The team delivered exactly what we needed on time and within budget. I would highly recommend their services.",
        person:"- Michael Chen, Startup Founder"
    },
    {
        title:"Their attention to detail and creative approach helped us stand out in a crowded market. Excellent work!",
        person:" - Emily Rodriguez, Business Owner"
    }
];

const slider = $(".slider");
const sliderContainer = $(".slider-container");
const dotsContainer = $(".dots-container");

slides.forEach((e, i) => {
    const { title, person } = e;

    const div = `<div class="slide ${i===0? "active": ""}" data-index="${i}">
       <p class="title">${title}</p>
       <span class="person">${person}</span>
    </div> `;

    sliderContainer.innerHTML += div;

    const dot = `<div class="dot ${i===0? "active": ""}" data-index="${i}"></div>`;

    dotsContainer.innerHTML +=dot;

})

const dots = $$(".dot")
const slidesItems = $$(".slide")

dots.forEach((dot, i) =>{
    dot.addEventListener("click", (e) => {
        const targetElement = e.currentTarget;

        dots.forEach(ee => ee.classList.remove("active"))

        targetElement.classList.add("active");

        slidesItems.forEach(ee => ee.classList.remove("active"))

        const index = targetElement.getAttribute("data-index");

        const targetedSlide = slidesItems[index];

        targetedSlide.classList.add("active")
    });
})

// Mobile Menu

const menu = $(".menu");
const nav = $(".nav");
const icon = menu.querySelector("i");

menu.addEventListener("click", () => {
    nav.classList.toggle("active");
    
    if (nav.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
        menu.style.cssText = "z-index:1000";
        
    } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
        menu.style.cssText = "z-index:''";
    }
});

const navLinks = $$(".nav a");
navLinks.forEach(e => {
    e.addEventListener("click", () => {
        nav.classList.remove("active");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
        menu.style.cssText = "z-index:''";
    });
});

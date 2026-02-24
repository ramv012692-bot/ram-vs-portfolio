// Smooth scroll
document.querySelectorAll("nav a").forEach(anchor=>{
anchor.addEventListener("click",function(e){
e.preventDefault();
const target=document.querySelector(this.getAttribute("href"));
if(target){
target.scrollIntoView({behavior:"smooth"});
}
});
});

// Active nav highlight
const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{
let current="";
sections.forEach(section=>{
const sectionTop=section.offsetTop-150;
if(pageYOffset>=sectionTop){
current=section.getAttribute("id");
}
});

navLinks.forEach(link=>{
link.classList.remove("active");
if(link.getAttribute("href")==="#"+current){
link.classList.add("active");
}
});
});

// Navbar shrink on scroll
const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

/* Typing Animation */
const words = [
    "Senior Full Stack Node.js Architect",
    "Cloud-Native Systems Engineer",
    "Event-Driven Microservices Specialist",
    "AWS Serverless & Kafka Expert"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;
const typingElement = document.getElementById("typing");

function typeEffect() {
    if (!typingElement) return;

    currentWord = words[i];

    if (!isDeleting) {
        typingElement.textContent = currentWord.substring(0, j++);
        if (j > currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        typingElement.textContent = currentWord.substring(0, j--);
        if (j === 0) {
            isDeleting = false;
            i = (i + 1) % words.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 40 : 80);
}

typeEffect();

/* Counter Animation */
const counters = document.querySelectorAll(".metric h3");

counters.forEach(counter => {
    const update = () => {
        const target = +counter.getAttribute("data-count");
        const count = +counter.innerText;
        const increment = target / 100;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(update, 20);
        } else {
            counter.innerText = target.toLocaleString();
        }
    };
    update();
});
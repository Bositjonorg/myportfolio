
// =================================
// BOSITJON.UZ - JAVASCRIPT
// =================================


// 1. LIGHT MODE / DARK MODE

const themeBtn = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

function updateThemeButton() {
    if (!themeBtn) return;

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "🌙 Dark Mode";
    } else {
        themeBtn.textContent = "☀️ Light Mode";
    }
}

updateThemeButton();

if (themeBtn) {
    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            localStorage.setItem("portfolioTheme", "light");
        } else {
            localStorage.setItem("portfolioTheme", "dark");
        }

        updateThemeButton();

    });
}


// 2. MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

        if (navbar.classList.contains("active")) {
            menuBtn.textContent = "✕";
            menuBtn.setAttribute("aria-label", "Menyuni yopish");
        } else {
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Menyuni ochish");
        }

    });

}


// 3. MENU LINKS

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbar) {
            navbar.classList.remove("active");
        }

        if (menuBtn) {
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Menyuni ochish");
        }

    });

});


// 4. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-title, .section-subtitle, .about-container, .skill-card, .project-card, .contact-form"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("show");
    });

}


// 5. CONTACT FORM

const contactForm = document.getElementById("contactform");
const formMessage = document.getElementById("formmessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            formMessage.textContent = "Iltimos, barcha maydonlarni to‘ldiring!";
            return;

        }

        formMessage.textContent =
            "Rahmat, " + name + "! Forma to‘ldirildi. Xabar yuborish uchun email xizmati ulanishi kerak.";

        contactForm.reset();

    });

}


// 6. ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// 7. CONSOLE MESSAGE

console.log("🚀 BOSITJON.UZ Portfolio ishga tushdi!");
console.log("💻 Portfolio muvaffaqiyatli yuklandi!");

const typingText = document.getElementById("typing-text");

const words = [
  "Frontend Developer",
  "UI/UX Designer",
  "Programmer",
  "IT Student"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingText.textContent = currentWord.substring(0, charIndex);

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 500;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// ANIMATED STATISTICS

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.dataset.target);

            let current = 0;
            const increment = Math.max(1, Math.ceil(target / 100));

            const updateCounter = () => {

                if (current < target) {

                    current = Math.min(current + increment, target);

                    counter.textContent = current;

                    requestAnimationFrame(updateCounter);

                } else {
                    counter.textContent = target + "+";
                }

            };

            updateCounter();

            observer.unobserve(counter);
        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    observer.observe(counter);
});
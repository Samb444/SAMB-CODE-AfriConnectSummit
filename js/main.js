
/* =========================
   DARK MODE + LOCALSTORAGE
========================= */
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {
        document.documentElement.dataset.theme =
            document.documentElement.dataset.theme === "dark" ? "" : "dark";

        if (document.documentElement.dataset.theme === "dark") {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }
    });

    window.addEventListener("load", () => {
        if (localStorage.getItem("theme") === "dark") {
            document.documentElement.dataset.theme = "dark";
        }
    });
}


/* =========================
   NAVBAR SCROLL EFFECT
========================= */
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";
    } else {
        navbar.style.boxShadow = "none";
    }
});


/* =========================
   COUNTDOWN
========================= */
const countdown = document.getElementById("countdown");

if (countdown) {

    const eventDate = new Date("2026-12-01 00:00:00").getTime();

    setInterval(() => {

        const now = new Date().getTime();
        const diff = eventDate - now;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        countdown.innerHTML = `
            ${days}j ${hours}h ${minutes}m ${seconds}s
        `;

    }, 1000);
}


/* =========================
   COUNTERS (STATS ANIMATION)
========================= */
const counters = document.querySelectorAll(".counter");

function animateCounters() {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");
        let count = 0;

        const update = () => {
            const increment = target / 100;

            if (count < target) {
                count += increment;
                counter.innerText = Math.floor(count);
                requestAnimationFrame(update);
            } else {
                counter.innerText = target;
            }
        };

        update();
    });
}

const statsSection = document.querySelector(".stats");

if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
            }
        });
    });

    observer.observe(statsSection);
}


/* =========================
   SCROLL ANIMATIONS
========================= */
const elements = document.querySelectorAll(".why-box, .speaker, .theme-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });

});

elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "0.6s ease";
    observer.observe(el);
});


/* =========================
   PROGRAMME TABS
========================= */
function showDay(id) {

    document.querySelectorAll(".tab").forEach(tab => {
        tab.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}


/* =========================
   FILTER INTERVENANTS
========================= */
function filterSpeakers(category) {

    const speakers = document.querySelectorAll(".speaker");

    speakers.forEach(speaker => {

        if (category === "all") {
            speaker.style.display = "block";
        }
        else if (speaker.dataset.category === category) {
            speaker.style.display = "block";
        }
        else {
            speaker.style.display = "none";
        }
    });
}


/* =========================
   FORM VALIDATION CONTACT
========================= */
const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            name === "" ||
            !emailRegex.test(email) ||
            phone.length < 8 ||
            message.length < 20
        ) {
            alert("Veuillez vérifier vos informations.");
        } else {
            alert("Inscription réussie !");
            form.reset();
        }
    });
}


/* =========================
   BACK TO TOP BUTTON
========================= */
const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    });

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* =========================
   FOOTER YEAR DYNAMIC
========================= */
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
/* =====================================================
   AFRICONNECT SUMMIT 2026
   SCRIPT.JS
   Gestion des interactions du site
===================================================== */


/* =====================================================
   MODE SOMBRE (DARK MODE)
===================================================== */

// Sélection du bouton permettant de changer le thème
const themeBtn = document.getElementById("theme-toggle");

// Récupération du thème enregistré dans le navigateur
const savedTheme = localStorage.getItem("theme");

// Appliquer automatiquement le thème sombre s'il était déjà enregistré
if(savedTheme === "dark"){

    document.documentElement.setAttribute(
        "data-theme",
        "dark"
    );

    // Changer l'icône du bouton
    if(themeBtn){
        themeBtn.textContent = "☀️";
    }

}

// Vérifier que le bouton existe avant d'ajouter l'événement
if(themeBtn){

themeBtn.addEventListener("click",()=>{

    // Récupération du thème actuellement utilisé
    const currentTheme =
    document.documentElement.getAttribute("data-theme");

    // Si le thème est sombre, revenir au thème clair
    if(currentTheme === "dark"){

        document.documentElement.removeAttribute("data-theme");

        localStorage.setItem(
            "theme",
            "light"
        );

        themeBtn.textContent="🌙";

    }else{

        // Activer le thème sombre
        document.documentElement.setAttribute(
            "data-theme",
            "dark"
        );

        localStorage.setItem(
            "theme",
            "dark"
        );

        themeBtn.textContent="☀️";

    }

});

}


/* =====================================================
   MENU BURGER RESPONSIVE
===================================================== */

// Sélection du bouton burger et du menu
const burger = document.getElementById("burger");
const nav = document.querySelector(".nav");

// Ouvrir ou fermer le menu sur mobile
if(burger){

burger.addEventListener("click",()=>{

    nav.classList.toggle("active");

});

}


/* =====================================================
   FERMETURE DU MENU APRÈS UN CLIC
===================================================== */

// Sélection de tous les liens du menu
const links = document.querySelectorAll(".nav a");

// Fermer automatiquement le menu lorsqu'un lien est sélectionné
links.forEach(link=>{

link.addEventListener("click",()=>{

    nav.classList.remove("active");

});

});


/* =====================================================
   EFFET DU HEADER AU DÉFILEMENT
===================================================== */

// Sélection de l'en-tête
const header = document.querySelector(".header");

// Ajouter une classe lorsque la page est défilée
window.addEventListener("scroll",()=>{

if(window.scrollY > 80){

    header.classList.add("scrolled");

}else{

    header.classList.remove("scrolled");

}

});


/* =====================================================
   BOUTON RETOUR EN HAUT
===================================================== */

// Sélection du bouton
const topBtn = document.getElementById("topBtn");

if(topBtn){

// Afficher le bouton après un certain défilement
window.addEventListener("scroll",()=>{

if(window.scrollY > 300){

    topBtn.style.display="block";

}else{

    topBtn.style.display="none";

}

});

// Remonter en haut de la page avec une animation
topBtn.addEventListener("click",()=>{

window.scrollTo({

    top:0,
    behavior:"smooth"

});

});

}


/* =====================================================
   ANNÉE AUTOMATIQUE DANS LE FOOTER
===================================================== */

// Sélection de la zone affichant l'année
const year = document.getElementById("year");

// Afficher automatiquement l'année actuelle
if(year){

year.textContent =
new Date().getFullYear();

}


/* =====================================================
   COMPTE À REBOURS DE L'ÉVÉNEMENT
===================================================== */

// Sélection des éléments du compteur
const days =
document.getElementById("days");

const hours =
document.getElementById("hours");

const minutes =
document.getElementById("minutes");

const seconds =
document.getElementById("seconds");

if(days && hours && minutes && seconds){

// Date officielle de l'événement
const eventDate =
new Date("November 20, 2026 09:00:00")
.getTime();

// Mise à jour du compteur chaque seconde
setInterval(()=>{

const now =
new Date().getTime();

const distance =
eventDate - now;

// Calcul des jours
const d =
Math.floor(
distance /
(1000*60*60*24)
);

// Calcul des heures
const h =
Math.floor(
(distance %
(1000*60*60*24))
/
(1000*60*60)
);

// Calcul des minutes
const m =
Math.floor(
(distance %
(1000*60*60))
/
(1000*60)
);

// Calcul des secondes
const s =
Math.floor(
(distance %
(1000*60))
/
1000
);

// Affichage des valeurs
days.textContent=d;
hours.textContent=h;
minutes.textContent=m;
seconds.textContent=s;

},1000);

}


/* =====================================================
   ANIMATION DES COMPTEURS
===================================================== */

// Sélection de tous les compteurs
const counters =
document.querySelectorAll(".counter");

// Observer permettant de lancer l'animation lorsque le compteur apparaît
const observerCounter =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter =
entry.target;

const target =
+counter.dataset.target;

let count=0;

const speed =
target / 100;

// Animation progressive du compteur
const update=()=>{

if(count < target){

count += speed;

counter.textContent =
Math.ceil(count);

setTimeout(update,20);

}else{

counter.textContent=target;

}

};

update();

observerCounter.unobserve(counter);

}

});

});

counters.forEach(counter=>{

observerCounter.observe(counter);

});


/* =====================================================
   ANIMATION D'APPARITION AU SCROLL
===================================================== */

// Sélection des éléments à animer
const elements =
document.querySelectorAll(
".stats, .why, .speaker, .speaker-card, .bento-item"
);

// Observer des animations
const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
"visible"
);

}

});

});

// Ajout de la classe d'animation
elements.forEach(element=>{

element.classList.add(
"fade-in"
);

observer.observe(element);

});


/* =====================================================
   ONGLETS DU PROGRAMME
===================================================== */

// Sélection des boutons et contenus
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

// Changer le contenu selon le jour sélectionné
tabButtons.forEach(button => {

button.addEventListener("click", () => {

tabButtons.forEach(btn => {
btn.classList.remove("active");
});

tabContents.forEach(content => {
content.classList.remove("active");
});

button.classList.add("active");

const day = button.dataset.day;

document.getElementById(day).classList.add("active");

});

});


/* =====================================================
   FILTRAGE DES INTERVENANTS
===================================================== */

// Sélection des boutons de filtre
const filterButtons = document.querySelectorAll(".filter-btn");

// Sélection des cartes des intervenants
const speakerCards = document.querySelectorAll(".speaker-card");

// Filtrer les intervenants selon leur catégorie
filterButtons.forEach(button => {

button.addEventListener("click", () => {

filterButtons.forEach(btn => {

btn.classList.remove("active");

});

button.classList.add("active");

const filter = button.dataset.filter;

speakerCards.forEach(card => {

const category = card.dataset.category;

if(filter === "all" || category === filter){

card.style.display = "block";

}else{

card.style.display = "none";

}

});

});

});


/* =====================================================
   VALIDATION DU FORMULAIRE D'INSCRIPTION
===================================================== */

// Sélection du formulaire
const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit", function(e){

// Empêcher l'envoi immédiat
e.preventDefault();

// Récupération des valeurs saisies
const nom = document.getElementById("nom").value.trim();
const email = document.getElementById("email").value.trim();
const telephone = document.getElementById("telephone").value.trim();
const message = document.getElementById("message").value.trim();

// Expression régulière de validation de l'email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Vérification du nom
if(nom === ""){

alert("Veuillez entrer votre nom complet.");

return;

}

// Vérification de l'email
if(!emailRegex.test(email)){

alert("Veuillez entrer une adresse email valide.");

return;

}

// Vérification du téléphone
if(telephone.length < 8 || isNaN(telephone)){

alert("Le numéro de téléphone doit contenir au moins 8 chiffres.");

return;

}

// Vérification du message
if(message === ""){

alert("Veuillez écrire votre motivation.");

return;

}

// Message de confirmation
alert("Inscription envoyée avec succès !");

// Réinitialiser le formulaire
contactForm.reset();

});

}
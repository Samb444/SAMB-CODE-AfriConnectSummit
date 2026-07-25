
const themeBtn = document.getElementById("theme-toggle");


const savedTheme = localStorage.getItem("theme");


if(savedTheme === "dark"){

    document.documentElement.setAttribute(
        "data-theme",
        "dark"
    );

    if(themeBtn){
        themeBtn.textContent = "☀️";
    }

}


if(themeBtn){

themeBtn.addEventListener("click",()=>{


    const currentTheme =
    document.documentElement.getAttribute("data-theme");


    if(currentTheme === "dark"){


        document.documentElement.removeAttribute("data-theme");

        localStorage.setItem(
            "theme",
            "light"
        );


        themeBtn.textContent="🌙";


    }else{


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


const burger = document.getElementById("burger");

const nav = document.querySelector(".nav");


if(burger){


burger.addEventListener("click",()=>{


    nav.classList.toggle("active");


});


}


const links = document.querySelectorAll(".nav a");


links.forEach(link=>{


link.addEventListener("click",()=>{


    nav.classList.remove("active");


});


});



const header = document.querySelector(".header");


window.addEventListener("scroll",()=>{


if(window.scrollY > 80){


    header.classList.add("scrolled");


}else{


    header.classList.remove("scrolled");


}


});


const topBtn = document.getElementById("topBtn");


if(topBtn){


window.addEventListener("scroll",()=>{


if(window.scrollY > 300){


    topBtn.style.display="block";


}else{


    topBtn.style.display="none";


}


});



topBtn.addEventListener("click",()=>{


window.scrollTo({

    top:0,

    behavior:"smooth"

});


});


}


const year = document.getElementById("year");


if(year){


year.textContent =
new Date().getFullYear();


}

const days =
document.getElementById("days");

const hours =
document.getElementById("hours");

const minutes =
document.getElementById("minutes");

const seconds =
document.getElementById("seconds");



if(days && hours && minutes && seconds){



const eventDate =
new Date("November 20, 2026 09:00:00")
.getTime();



setInterval(()=>{


const now =
new Date().getTime();



const distance =
eventDate - now;



const d =
Math.floor(
distance /
(1000*60*60*24)
);



const h =
Math.floor(
(distance %
(1000*60*60*24))
/
(1000*60*60)
);



const m =
Math.floor(
(distance %
(1000*60*60))
/
(1000*60)
);



const s =
Math.floor(
(distance %
(1000*60))
/
1000
);



days.textContent=d;

hours.textContent=h;

minutes.textContent=m;

seconds.textContent=s;



},1000);



}

const counters =
document.querySelectorAll(".counter");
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

const elements =
document.querySelectorAll(
".stats, .why, .speaker, .speaker-card, .bento-item"
);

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



elements.forEach(element=>{


element.classList.add(
"fade-in"
);


observer.observe(element);


});

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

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



const filterButtons = document.querySelectorAll(".filter-btn");
const speakerCards = document.querySelectorAll(".speaker-card");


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

            }

            else{

                card.style.display = "none";

            }


        });


    });


});





const contactForm = document.getElementById("contactForm");


if(contactForm){


contactForm.addEventListener("submit", function(e){


    e.preventDefault();



    const nom = document.getElementById("nom").value.trim();

    const email = document.getElementById("email").value.trim();

    const telephone = document.getElementById("telephone").value.trim();

    const message = document.getElementById("message").value.trim();



    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



    if(nom === ""){

        alert("Veuillez entrer votre nom complet.");

        return;

    }



    if(!emailRegex.test(email)){

        alert("Veuillez entrer une adresse email valide.");

        return;

    }



    if(telephone.length < 8 || isNaN(telephone)){

        alert("Le numéro de téléphone doit contenir au moins 8 chiffres.");

        return;

    }



    if(message === ""){

        alert("Veuillez écrire votre motivation.");

        return;

    }



    alert("Inscription envoyée avec succès !");


    contactForm.reset();


});


}


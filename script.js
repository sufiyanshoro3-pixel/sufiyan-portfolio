// ========================================
// SUFIYAN SHORO PORTFOLIO - JAVASCRIPT
// ========================================


// 1. PAGE LOAD MESSAGE
console.log("Sufiyan Shoro Portfolio Loaded Successfully!");


// 2. NAVIGATION ACTIVE EFFECT

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// 3. BUTTON CLICK MESSAGE

const hireButtons = document.querySelectorAll(".btn");

hireButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        console.log("Thank you for visiting Sufiyan Shoro Portfolio!");

    });

});


// 4. SCROLL ANIMATION

const cards = document.querySelectorAll(
    ".service-card, .info-box div, .contact-box"
);

const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


// 5. INITIAL CARD STYLE

cards.forEach(function(card) {

    card.style.opacity = "0";

    card.style.transform = "translateY(30px)";

    card.style.transition = "all 0.7s ease";

    observer.observe(card);

});


// 6. CURRENT YEAR AUTOMATICALLY

const footerText = document.querySelector("footer p");

if (footerText) {

    const currentYear = new Date().getFullYear();

    footerText.innerHTML =
        "© " + currentYear +
        " Sufiyan Shoro. All Rights Reserved.";

}


// 7. WELCOME MESSAGE

window.addEventListener("load", function() {

    console.log(
        "Welcome to Sufiyan Shoro - Web Designer & Developer"
    );

});
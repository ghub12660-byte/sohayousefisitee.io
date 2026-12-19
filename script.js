// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {

    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a link

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Current Year

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// Back To Top

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// MARTYRS SEARCH

const searchInput = document.getElementById("searchInput");

const profileCards = document.querySelectorAll(".profile-card");

const noResults = document.getElementById("noResults");


searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.trim().toLowerCase();

    let foundProfiles = 0;

    profileCards.forEach(function (card) {

        const profileName = card.dataset.name.toLowerCase();

        if (profileName.includes(searchValue)) {

            card.style.display = "block";

            foundProfiles++;

        } else {

            card.style.display = "none";

        }

    });


    if (foundProfiles === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".section-heading, .about-text, .archive-card, " +
    ".profile-card, .gallery-item, .timeline-note"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});
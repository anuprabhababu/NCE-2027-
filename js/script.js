document.addEventListener("DOMContentLoaded", function() {

    console.log("NCE3 2027 Website Loaded Successfully!");

    // Automatically close mobile menu after clicking a link
    const navLinks = document.querySelectorAll(".nav-links a");
    const navbar = document.querySelector(".navbar nav");

    navLinks.forEach(function(link) {
        link.addEventListener("click", function() {
            if (window.innerWidth <= 900 && navbar) {
                navbar.classList.remove("active");
            }
        });
    });

});

/* =========================================
   TECHNICAL TRACK FILTERS
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    const filterButtons = document.querySelectorAll(".track-filter");
    const trackCards = document.querySelectorAll(".track-card");

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedFilter = button.dataset.filter;

            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            trackCards.forEach(function (card) {
                const category = card.dataset.category;

                if (
                    selectedFilter === "all" ||
                    category === selectedFilter
                ) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });
});

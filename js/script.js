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

/* =================================
   CONFERENCE GALLERY SLIDESHOW
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".gallery-slide");
    const dots = document.querySelectorAll(".gallery-dot");
    const prevButton = document.querySelector(".gallery-prev");
    const nextButton = document.querySelector(".gallery-next");
    const slideshow = document.querySelector(".gallery-slideshow");

    if (!slides.length || !dots.length || !prevButton || !nextButton) {
        return;
    }

    let currentIndex = 0;
    let slideshowInterval;

    function showSlide(index) {
        slides[currentIndex].classList.remove("active");
        dots[currentIndex].classList.remove("active");

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function previousSlide() {
        showSlide(currentIndex - 1);
    }

    function startSlideshow() {
        clearInterval(slideshowInterval);
        slideshowInterval = setInterval(nextSlide, 4000);
    }

    nextButton.addEventListener("click", function () {
        nextSlide();
        startSlideshow();
    });

    prevButton.addEventListener("click", function () {
        previousSlide();
        startSlideshow();
    });

    dots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            showSlide(index);
            startSlideshow();
        });
    });

    slideshow.addEventListener("mouseenter", function () {
        clearInterval(slideshowInterval);
    });

    slideshow.addEventListener("mouseleave", startSlideshow);

    startSlideshow();

});

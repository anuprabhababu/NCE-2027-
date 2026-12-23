document.addEventListener("DOMContentLoaded", function() {

    const menuToggle = document.getElementById("menuToggle") ||
        document.getElementById("menu-toggle");

    const navbar = document.querySelector(".navbar nav");

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function() {
            navbar.classList.toggle("active");
        });

        navbar.querySelectorAll("a").forEach(function(link) {
            link.addEventListener("click", function() {
                if (window.innerWidth <= 900) {
                    navbar.classList.remove("active");
                }
            });
        });

    }

});
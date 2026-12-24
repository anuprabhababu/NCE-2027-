
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle =
        document.getElementById("menuToggle") ||
        document.getElementById("menu-toggle");

    const navbar = document.querySelector(".navbar nav");

    if (menuToggle && navbar) {

        // Open or close menu using hamburger button
        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();
            navbar.classList.toggle("active");
        });

        // Close menu when a navigation link is selected
        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
            });
        });

        // Close menu when clicking outside the navbar
        document.addEventListener("click", function (event) {
            if (
                !navbar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navbar.classList.remove("active");
            }
        });

        // Close menu when Escape is pressed
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                navbar.classList.remove("active");
            }
        });

    }

});

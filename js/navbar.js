document.addEventListener("DOMContentLoaded", function() {

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.querySelector(".navbar nav");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function() {
            navbar.classList.toggle("active");
        });
    }

});
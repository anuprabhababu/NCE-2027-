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

document.addEventListener("DOMContentLoaded", () => {

    // Find the navbar elements on the current page
    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    const menuToggle = navbar.querySelector(".menu-toggle");
    const nav = navbar.querySelector("nav");

    // Stop if the required elements are missing
    if (!menuToggle || !nav) {
        console.warn("Navbar or menu button not found.");
        return;
    }

    // Update accessibility information
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    // Function to close the menu
    function closeMenu() {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    // Hamburger button click
    menuToggle.addEventListener("click", (event) => {
        event.stopPropagation();

        const isOpen = nav.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close menu after clicking a navigation link
    nav.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            closeMenu();
        }
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
        if (!navbar.contains(event.target)) {
            closeMenu();
        }
    });

    // Close menu using Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Reset menu when switching to desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 1000) {
            closeMenu();
        }
    });

});

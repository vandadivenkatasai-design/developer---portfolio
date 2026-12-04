// Welcome Message
console.log("Welcome to Venkat Sai Portfolio!");

// Navbar Scroll Effect
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#020617";
    } else {
        header.style.background = "#111827";
    }
});

// Contact Email Click Message
console.log("Portfolio website loaded successfully!");
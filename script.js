// =================================
// STICKY HEADER + RESPONSIVE NAVIGATION
// =================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const siteHeader = document.querySelector("header");

function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

function openMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
    menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function (event) {
        event.stopPropagation();

        if (navLinks.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
        if (
            navLinks.classList.contains("active") &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 600) {
            closeMenu();
        }
    });
}

if (siteHeader) {
    const updateHeader = function () {
        siteHeader.classList.toggle("is-scrolled", window.scrollY > 10);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
}

// =================================
// AUTOMATIC COPYRIGHT YEAR
// =================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =================================
// CONTACT FORM
// =================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        const status = document.getElementById("form-status");

        const portfolioEmail = "YOUR_EMAIL@example.com";

        if (!name || !email || !message) {

            status.textContent = "Please complete all fields.";
            return;

        }

        if (portfolioEmail === "YOUR_EMAIL@example.com") {

            status.textContent =
                "Please configure your email address first.";

            return;

        }

        const subject = encodeURIComponent(
            "Message from Portfolio Website"
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        status.textContent =
            "Opening your email application. Please press Send.";

        window.location.href =
            "mailto:" + portfolioEmail +
            "?subject=" + subject +
            "&body=" + body;

    });

}
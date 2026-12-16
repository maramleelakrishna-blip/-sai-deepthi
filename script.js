
// Automatically update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Scroll reveal animations
const elements = document.querySelectorAll(
    ".collection-card, .about, .contact, .hero-content"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.1
    }
);

elements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});

// Active navigation link
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "home";

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 180) {
            current = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );
    });
});

/* ================= MENU TOGGLE ================= */
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

/* Close menu when clicking a link (mobile UX) */
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

/* ================= ACTIVE LINK HIGHLIGHT ================= */
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add("active");
    }
});

/* ================= SCROLL REVEAL ================= */
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            el.classList.add("active");
        }
    });
});

/* ================= LOADER + BODY LOADED ================= */
window.addEventListener("load", () => {
    /* Hide loader */
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";
    setTimeout(() => {
        loader.style.display = "none";
    }, 500);

    /* Show body content */
    document.body.classList.add("loaded");
});

/* ================= THEME TOGGLE ================= */
const themeToggle = document.getElementById("theme-toggle");

/* Load saved theme and sync icon */
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}

/* Toggle on click */
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }
});

/* ================= DYNAMIC BLOG CARDS (blog page only) ================= */
const blogContainer = document.getElementById("blog-container");

if (blogContainer) {
    fetch("blog.json")
        .then(res => res.json())
        .then(data => {
            data.forEach(post => {
                const card = document.createElement("div");
                card.classList.add("card");

                card.innerHTML = `
                    <img src="${post.image}" alt="${post.title}" loading="lazy">
                    <h3>${post.title}</h3>
                    <p>${post.desc}</p>
                `;

                blogContainer.appendChild(card);
            });
        })
        .catch(err => {
            console.warn("Could not load blog posts:", err);
        });
}
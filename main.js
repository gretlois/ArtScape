document.addEventListener("DOMContentLoaded", () => {
    const pages = document.querySelectorAll(".page");
    const cards = document.querySelectorAll(".card, .card_s, .card-portrait");
    const toggles = document.querySelectorAll(".menu-toggle");

    toggles.forEach((toggle) => {
        const nav = toggle.closest(".nav-bar");
        if (!nav) return;

        toggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("nav-open");
            toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("nav-open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                } else {
                    entry.target.classList.remove("active");
                }
            });
        },
        {
            threshold: [0.25, 0.5, 0.75],
            rootMargin: "0px 0px -10% 0px"
        }
    );

    pages.forEach((page) => observer.observe(page));

    const cardObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = Number(entry.target.dataset.stagger || 0);
                    setTimeout(() => entry.target.classList.add("visible"), index * 120);
                } else {
                    entry.target.classList.remove("visible");
                }
            });
        },
        { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );

    cards.forEach((card, i) => {
        card.dataset.stagger = (i % 3).toString();
        cardObserver.observe(card);
    });
});

function openModal(src, title, desc) {
  document.getElementById("modalImg").src = src;
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}


document.addEventListener("DOMContentLoaded", () => {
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
});

var membersList = [
    { img: "pic/reformina.jpg", sName: "Maria Alexa", fName: "Maria Alexa O. Reformina" },
    { img: "pic/miralles.png", sName: "Jemimah Lois", fName: "Jemimah Lois S. Miralles" },
    { img: "pic/cuanan.jpg", sName: "Marin Cuanan", fName: "Marvin Cuanan" },
    { img: "pic/praxides.jpg", sName: "Jillien Praxides", fName: "Jillien Praxides" },
    { img: "pic/diwa.jpg", sName: "Mivel Anne", fName: "Mivel Anne Darang" },
    { img: "pic/cuayson.jpg", sName: "John Lawrence", fName: "John Lawrence Cuayson" },
    { img: "pic/cabungason.jpg", sName: "Rowena", fName: "Rowena Cabungson" },
    { img: "pic/balastro.jpg", sName: "Mary Del", fName: "Mary del Balbastro" },
];

var currentPos = 0;

function updateGallery() {
    const container = document.getElementById('picRow');
    if (!container) return;

    let html = '';
    for (let i = -1; i <= 1; i++) {
        let index = (currentPos + i + membersList.length) % membersList.length;
        let p = membersList[index];
        let active = i === 0 ? 'dev-card active' : 'dev-card';

        html += `
            <div class="${active}">
                <img src="${p.img}">
                <div>${i === 0 ? p.fName : p.sName}</div>
            </div>`;
    }
    container.innerHTML = html;
}

function moveCenter(step) {
    currentPos = (currentPos + step + membersList.length) % membersList.length;
    updateGallery();
}

updateGallery();

document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll(".navlinks a");
    const paginaAtual = window.location.pathname.split("/").pop();

    links.forEach(link => {
        const href = link.getAttribute("href");

        if (href === paginaAtual) {
            link.classList.add("active");
        }
    });

});
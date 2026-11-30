// Ouverture / fermeture des blocs repliables (une SAE = un bouton + un contenu).
// Le script n'est chargé qu'une seule fois (il était auparavant aussi dans le HTML,
// ce qui ouvrait puis refermait aussitôt chaque bloc).
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".collapsible").forEach(function (bouton) {
        bouton.setAttribute("aria-expanded", "false");

        bouton.addEventListener("click", function () {
            const contenu = bouton.nextElementSibling;
            const estOuvert = contenu.classList.toggle("open");
            bouton.classList.toggle("active", estOuvert);
            bouton.setAttribute("aria-expanded", String(estOuvert));
        });
    });
});

const hamburgerBtn = document.getElementById("hamburger-btn");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-links a");

hamburgerBtn.addEventListener("click", () => {
    const estOuvert = navMenu.classList.toggle("active");
    hamburgerBtn.setAttribute("aria-expanded", estOuvert);
});

// Fermer le menu quand on clique sur un lien
navLinks.forEach((lien) => {
    lien.addEventListener("click", () => {
        navMenu.classList.remove("active");
        hamburgerBtn.setAttribute("aria-expanded", "false");
    });
});

// =========================================
// 2. Validation du formulaire de réservation
// =========================================
const reservationForm = document.getElementById("reservation-form");

reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomInput = document.getElementById("nom");
    const dateInput = document.getElementById("date");
    const personnesInput = document.getElementById("personnes");

    const errorNom = document.getElementById("error-nom");
    const errorDate = document.getElementById("error-date");
    const errorPersonnes = document.getElementById("error-personnes");
    const successMsg = document.getElementById("reservation-success");

    // Réinitialiser les messages
    errorNom.textContent = "";
    errorDate.textContent = "";
    errorPersonnes.textContent = "";
    successMsg.textContent = "";

    let estValide = true;

    // Vérifier le nom
    if (nomInput.value.trim().length < 3) {
        errorNom.textContent = "Veuillez saisir votre nom complet (minimum 3 caractères).";
        estValide = false;
    }

    // Vérifier la date (ne doit pas être vide ni passée)
    if (!dateInput.value) {
        errorDate.textContent = "Veuillez choisir une date de réservation.";
        estValide = false;
    } else {
        const dateChoisie = new Date(dateInput.value);
        const aujourdhui = new Date();
        aujourdhui.setHours(0, 0, 0, 0);

        if (dateChoisie < aujourdhui) {
            errorDate.textContent = "La date choisie ne peut pas être dans le passé.";
            estValide = false;
        }
    }

    // Vérifier le nombre de personnes
    const nbPersonnes = Number(personnesInput.value);
    if (!personnesInput.value || Number.isNaN(nbPersonnes) || nbPersonnes < 1 || nbPersonnes > 20) {
        errorPersonnes.textContent = "Veuillez indiquer un nombre de personnes entre 1 et 20.";
        estValide = false;
    }

    // Confirmation
    if (estValide) {
        successMsg.textContent = `✅ Merci ${nomInput.value.trim()} ! Votre table pour ${nbPersonnes} personne(s) le ${dateInput.value} est bien réservée.`;
        reservationForm.reset();
    }
});
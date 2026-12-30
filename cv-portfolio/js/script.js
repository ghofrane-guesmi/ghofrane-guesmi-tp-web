const themeToggleBtn = document.getElementById("theme-toggle");

// Charger le thème sauvegardé si présent
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggleBtn.textContent = "☀️ Mode clair";
}

themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        themeToggleBtn.textContent = "☀️ Mode clair";
        localStorage.setItem("theme", "dark");
    } else {
        themeToggleBtn.textContent = "🌙 Mode sombre";
        localStorage.setItem("theme", "light");
    }
});

// =========================================
// 2. Animation des barres de compétences au chargement
// =========================================
function animerCompetences() {
    const barres = document.querySelectorAll(".progress-fill");
    barres.forEach((barre) => {
        const largeurCible = barre.getAttribute("data-width");
        barre.style.width = largeurCible;
    });
}

window.addEventListener("load", animerCompetences);

// =========================================
// 3. Bouton « Retour en haut »
// =========================================
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// =========================================
// 4. Validation du formulaire de contact côté client
// =========================================
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomInput = document.getElementById("nom");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const errorNom = document.getElementById("error-nom");
    const errorEmail = document.getElementById("error-email");
    const errorMessage = document.getElementById("error-message");
    const formSuccess = document.getElementById("form-success");

    // Réinitialisation des messages
    errorNom.textContent = "";
    errorEmail.textContent = "";
    errorMessage.textContent = "";
    formSuccess.textContent = "";

    let estValide = true;

    // Validation du nom
    if (nomInput.value.trim().length < 3) {
        errorNom.textContent = "Veuillez saisir votre nom complet (au moins 3 caractères).";
        estValide = false;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        errorEmail.textContent = "Veuillez saisir une adresse e-mail valide.";
        estValide = false;
    }

    // Validation du message
    if (messageInput.value.trim().length < 10) {
        errorMessage.textContent = "Votre message doit contenir au moins 10 caractères.";
        estValide = false;
    }

    // Si tout est valide
    if (estValide) {
        formSuccess.textContent = "✅ Merci ! Votre message a bien été validé et envoyé.";
        contactForm.reset();
    }
});
// Récupération des éléments du DOM
const form = document.getElementById("weightForm");
const resultatText = document.querySelector(".resultat-text");
const resultatInfo = document.querySelector(".resultat-info");
const tailleInput = document.getElementById("taille");
const sexHInput = document.getElementById("sexH");
const sexFInput = document.getElementById("sexF");

// Constantes pour les limites de validation
const MIN_TAILLE = 50;
const MAX_TAILLE = 250;

// Événement de soumission du formulaire
form.addEventListener("submit", handleFormSubmit);

/**
 * Gère la soumission du formulaire
 * @param {Event} e - L'événement de soumission
 */
function handleFormSubmit(e) {
    e.preventDefault();
    calculerPoids();
}

/**
 * Calcule le poids idéal selon la formule de Lorentz
 * Formule pour homme: Taille - 100 - ((Taille - 150) / 4)
 * Formule pour femme: Taille - 100 - ((Taille - 150) / 2.5)
 */
function calculerPoids() {
    // Récupération des valeurs
    const taille = parseFloat(tailleInput.value);
    const sexe = sexHInput.checked ? "homme" : sexFInput.checked ? "femme" : null;

    // Validation des données
    if (!validerDonnees(taille, sexe)) {
        return;
    }

    // Calcul du poids idéal
    let poidsIdeal;
    if (sexe === "homme") {
        poidsIdeal = taille - 100 - ((taille - 150) / 4);
    } else {
        poidsIdeal = taille - 100 - ((taille - 150) / 2.5);
    }

    // Affichage du résultat
    afficherResultat(poidsIdeal.toFixed(1), true);
}

/**
 * Valide les données saisies par l'utilisateur
 * @param {number} taille - La taille en centimètres
 * @param {string|null} sexe - Le sexe sélectionné
 * @returns {boolean} - True si les données sont valides, False sinon
 */
function validerDonnees(taille, sexe) {
    // Vérification du sexe
    if (!sexe) {
        afficherErreur("Veuillez sélectionner votre sexe.");
        return false;
    }

    // Vérification de la taille
    if (!taille || isNaN(taille)) {
        afficherErreur("Veuillez saisir votre taille en centimètres.");
        return false;
    }

    if (taille < MIN_TAILLE || taille > MAX_TAILLE) {
        afficherErreur(
            `La taille doit être comprise entre ${MIN_TAILLE} et ${MAX_TAILLE} centimètres.`
        );
        return false;
    }

    return true;
}

/**
 * Affiche le résultat du calcul
 * @param {string} poids - Le poids idéal calculé
 * @param {boolean} success - True si le calcul est réussi
 */
function afficherResultat(poids, success) {
    if (success) {
        resultatText.textContent = `${poids} kg`;
        resultatText.style.color = "#333";
        resultatInfo.textContent = "✨ Voici votre poids idéal ✨";
        resultatInfo.style.color = "#667eea";
        resultatInfo.style.fontWeight = "500";
    }
}

/**
 * Affiche un message d'erreur
 * @param {string} message - Le message d'erreur à afficher
 */
function afficherErreur(message) {
    resultatText.textContent = "--";
    resultatText.style.color = "#999";
    resultatInfo.textContent = `⚠️ ${message}`;
    resultatInfo.style.color = "#e74c3c";
    resultatInfo.style.fontWeight = "500";
}

// Amélioration de l'expérience utilisateur : validation en temps réel
tailleInput.addEventListener("input", function() {
    const valeur = parseFloat(this.value);
    if (valeur && (valeur < MIN_TAILLE || valeur > MAX_TAILLE)) {
        this.style.borderColor = "#e74c3c";
    } else {
        this.style.borderColor = "#e0e0e0";
    }
});

// Réinitialisation de la bordure lors de la saisie
tailleInput.addEventListener("focus", function() {
    this.style.borderColor = "#667eea";
});

// Animation au chargement de la page
window.addEventListener("load", function() {
    form.style.opacity = "0";
    form.style.transform = "translateY(20px)";
    form.style.transition = "all 0.6s ease-out";
    
    setTimeout(() => {
        form.style.opacity = "1";
        form.style.transform = "translateY(0)";
    }, 300);
});

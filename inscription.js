// URL de votre API PHP
const API_URL = 'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COMPTE/inscription.php';
// const API_PHOTO = 'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COMPTE/fichier.php';

// Éléments du DOM
const registerForm = document.getElementById('registerForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnSpinner = document.getElementById('btnSpinner');
const messageDiv = document.getElementById('message');

// Écouteurs d'événements
registerForm.addEventListener('submit', handleFormSubmit);

// Affichage des erreurs
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
}

// Affichage des messages
function showMessage(message, type) {
    messageDiv.textContent = message;
    messageDiv.className = `p-4 rounded-b-2xl text-center ${type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`;
    messageDiv.classList.remove('hidden');

    // Masquer le message après 5 secondes
    setTimeout(() => {
        messageDiv.classList.add('hidden');
    }, 5000);
}

// Soumission du formulaire
async function handleFormSubmit(event) {
    event.preventDefault();

    // Récupération des données du formulaire
    const formData = new FormData(event.target);

    // État de chargement
    submitBtn.disabled = true;
    btnText.textContent = 'Inscription en cours...';
    btnSpinner.classList.remove('hidden');

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.status == 200) {

            showMessage('Inscription réussie !', 'success');

            registerForm.reset();
            setTimeout(() => {
                window.location.href = 'http://localhost:5173/';
            }, 2000);

        } else {
            showMessage(result.error || result.result, 'error');
        }



    } catch (error) {
        console.error('Erreur:', error);
        showMessage('Erreur de connexion au serveur', 'error');
    } finally {
        // Réinitialiser l'état du bouton
        submitBtn.disabled = false;
        btnText.textContent = 'S\'inscrire';
        btnSpinner.classList.add('hidden');
    }
}
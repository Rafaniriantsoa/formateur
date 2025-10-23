// URL de votre API PHP pour la connexion
const URL_API = 'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COMPTE/connexion.php';

// Éléments du DOM
const loginForm = document.getElementById('loginForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnSpinner = document.getElementById('btnSpinner');
const messageDiv = document.getElementById('message');

// Écouteurs d'événements
loginForm.addEventListener('submit', handleLoginSubmit);

// Affichage des erreurs
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
}

// Affichage des messages
function showMessage(message, type) {
    messageDiv.textContent = message;
    messageDiv.className = `p-4 rounded-b-2xl ${type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`;
    messageDiv.classList.remove('hidden');

    // Masquer le message après 5 secondes
    setTimeout(() => {
        messageDiv.classList.add('hidden');
    }, 5000);
}

// Soumission du formulaire de connexion
async function handleLoginSubmit(event) {
    event.preventDefault();

    // Récupération des données du formulaire
    const formData = new FormData();
    formData.append('email', document.getElementById('email').value);
    formData.append('mot_de_passe', document.getElementById('mot_de_passe').value);

    // État de chargement
    submitBtn.disabled = true;
    btnText.textContent = 'Connexion en cours...';
    btnSpinner.classList.remove('hidden');

    try {
        // Envoi des données à l'API
        const response = await fetch(URL_API, {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.status == 200) {
            showMessage('Connexion réussie !', 'success');
            loginForm.reset();

            // Redirection après succès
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
        btnText.textContent = 'Se connecter';
        btnSpinner.classList.add('hidden');
    }
}
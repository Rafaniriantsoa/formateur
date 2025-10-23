// URL de votre API PHP
const API_URL = 'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COMPTE/inscription.php';
const API_PHOTO = 'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COMPTE/photo.php';

// Éléments du DOM
const registerForm = document.getElementById('registerForm');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnSpinner = document.getElementById('btnSpinner');
const messageDiv = document.getElementById('message');
const profilePictureInput = document.getElementById('photo');
const imagePreview = document.getElementById('imagePreview');

// Écouteurs d'événements
profilePictureInput.addEventListener('change', handleImagePreview);
registerForm.addEventListener('submit', handleFormSubmit);

// Aperçu de l'image sélectionnée
function handleImagePreview(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            imagePreview.innerHTML = `<img src="${e.target.result}" class="w-full h-full rounded-full object-cover" alt="Aperçu">`;
        };
        reader.readAsDataURL(file);
    }
}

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
    const formData = new FormData();
    const formDataPhoto = new FormData()
    // Ajouter les champs texte
    formData.append('nom_prenom', document.getElementById('nom_prenom').value);
    formData.append('email', document.getElementById('email').value);
    formData.append('mot_de_passe', document.getElementById('mot_de_passe').value);
    formData.append('c_mot_de_passe', document.getElementById('c_mot_de_passe').value);

    const profilePicture = document.getElementById('photo').files[0];
    if (profilePicture) {
        formData.append('photo', profilePicture.name);
        formDataPhoto.append('photo', profilePicture)
        // formData.append('photo', profilePicture);
    }
    else {
        formData.append('photo', '');
    }

    // État de chargement
    submitBtn.disabled = true;
    btnText.textContent = 'Inscription en cours...';
    btnSpinner.classList.remove('hidden');

    try {

        // Envoi des données à l'API


        const response = await fetch(API_URL, {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.status == 200) {

            fetch(API_PHOTO, {
                method: 'POST',
                body: formDataPhoto
            });

            showMessage('Inscription réussie !', 'success');

            registerForm.reset();
            imagePreview.innerHTML = '<i class="fas fa-user text-xl"></i>';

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
        btnText.textContent = 'S\'inscrire';
        btnSpinner.classList.add('hidden');
    }
}
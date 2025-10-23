<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inscription</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>

<body class="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <!-- En-tête -->
        <div class="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
            <h1 class="text-2xl font-bold text-center">Créer un compte</h1>
            <p class="text-blue-100 text-center mt-2">Un compte pour le formateur</p>
        </div>

        <!-- Formulaire -->
        <form id="registerForm" class="p-6 space-y-5" enctype="multipart/form-data" >

            <!-- Nom complet -->
            <div>
                <label for="nom_prenom" class="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                <div class="relative">
                    <input
                        type="text"
                        id="nom_prenom"
                        name="nom_prenom"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        placeholder="Votre nom et prénom(s)">
                    <i class="fas fa-user absolute right-3 top-3.5 text-gray-400"></i>
                </div>
                <!-- <p id="nomPrenomError" class="text-red-500 text-xs mt-1 hidden"></p> -->
            </div>

            <!-- Email -->
            <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Adresse email</label>
                <div class="relative">
                    <input
                        type="text"
                        id="email"
                        name="email"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        placeholder="exemple@email.com">
                    <i class="fas fa-envelope absolute right-3 top-3.5 text-gray-400"></i>
                </div>
                <!-- <p id="emailError" class="text-red-500 text-xs mt-1 hidden"></p> -->
            </div>

            <!-- Mot de passe -->
            <div>
                <label for="mot_de_passe" class="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                <div class="relative">
                    <input
                        type="password"
                        id="mot_de_passe"
                        name="mot_de_passe"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        placeholder="Votre mot de passe">
                    <i class="fas fa-lock absolute right-3 top-3.5 text-gray-400"></i>
                </div>
                <!-- <p id="passwordError" class="text-red-500 text-xs mt-1 hidden"></p> -->
            </div>

            <!-- Confirmation mot de passe -->
            <div>
                <label for="c_mot_de_passe" class="block text-sm font-medium text-gray-700 mb-1">Confirmer le mot de passe</label>
                <div class="relative">
                    <input
                        type="password"
                        id="c_mot_de_passe"
                        name="c_mot_de_passe"
                        class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        placeholder="Confirmez votre mot de passe">
                    <i class="fas fa-lock absolute right-3 top-3.5 text-gray-400"></i>
                </div>
                <!-- <p id="confirmPasswordError" class="text-red-500 text-xs mt-1 hidden"></p> -->
            </div>

            <!-- Photo de profil -->
            <div>
                <label for="photo" class="block text-sm font-medium text-gray-700 mb-1">Photo de profil</label>
                <!-- <input type="file" id="photo" name="photo" class="border"> -->
                <div class="flex items-center space-x-4">
                    <div class="relative">
                        <input type="file" id="photo" name="photo" accept="image/*" class="hidden">
                        <label for="photo" class="cursor-pointer">
                            <div id="imagePreview"
                                class="w-20 h-20 rounded-full bg-gray-200 border-2 border-dashed border-gray-400 flex items-center justify-center text-gray-500 hover:bg-gray-300 transition">
                                <i class="fas fa-user text-xl"></i>
                            </div>
                        </label>
                    </div>
                    <div>
                        <p class="text-sm text-gray-600">Cliquez pour sélectionner une image</p>
                        <p class="text-xs text-gray-500">Ajoutez une photo pour vous représenter</p>
                    </div>
                </div>
            </div>

            <!-- Bouton d'inscription -->
            <button id="submitBtn"
                class="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition focus:ring-4 focus:ring-blue-300 focus:outline-none flex items-center justify-center">
                <span id="btnText">S'inscrire</span>
                <div id="btnSpinner" class="hidden ml-2">
                    <i class="fas fa-spinner fa-spin"></i>
                </div>
            </button>
            <!-- Lien de connexion -->
            <div class="text-center pt-2">
                <p class="text-gray-600">Déjà inscrit?
                    <a href="./connexion.php" class="text-blue-600 font-medium hover:text-blue-800 transition">Se connecter</a>
                </p>
            </div>
        </form>

        <!-- Message de succès/erreur -->
        <div id="message" class="hidden p-4 rounded-b-2xl text-center"></div>
    </div>

    <script src="./inscription.js"></script>
</body>

</html>
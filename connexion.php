<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Connexion</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>

<body class="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center justify-center p-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <!-- En-tête -->
        <div class="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
            <h1 class="text-2xl font-bold text-center">Connexion</h1>
            <p class="text-blue-100 text-center mt-2">Accédez à votre espace</p>
        </div>

        <!-- Formulaire -->
        <form id="loginForm" class="p-6 space-y-5">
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
            </div>


            <!-- Bouton de connexion -->
            <button
                type="submit"
                id="submitBtn"
                class="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition focus:ring-4 focus:ring-blue-300 focus:outline-none flex items-center justify-center">
                <span id="btnText">Se connecter</span>
                <div id="btnSpinner" class="hidden ml-2">
                    <i class="fas fa-spinner fa-spin"></i>
                </div>
            </button>

            <!-- Lien d'inscription -->
            <div class="text-center pt-2">
                <p class="text-gray-600">Pas encore de compte?
                    <a href="./inscription.php" class="text-blue-600 font-medium hover:text-blue-800 transition">S'inscrire</a>
                </p>
            </div>
        </form>

        <!-- Message de succès/erreur -->
        <div id="message" class="hidden p-4 rounded-b-2xl"></div>
    </div>

    <script src="./connexion.js"></script>
</body>

</html>
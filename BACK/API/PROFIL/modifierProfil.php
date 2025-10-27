<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");

require '../../CONFIG/config.php';
require '../../MODEL/DataLayerProfil.php';
require '../../ENTITE/formateurEntity.php';
require '../commun_service.php';

session_start();

$db = new DataLayerProfil();

if (isset($_SESSION['id_formateur'])) {

    if (
        isset($_POST['nom_prenom']) && !empty($_POST['nom_prenom']) &&
        isset($_POST['email']) && !empty($_POST['email'])
    ) {

        if (
            ($_POST['mot_de_passe']) !== ($_POST['c_mot_de_passe'])
        ) {
            produceError("Les mots de passe ne correspondent pas !");
        } else {
            // if ($_POST['mot_de_passe'] === $_POST['c_mot_de_passe']) {

            $formateur = new FormateurEntity();
            $formateur->setId($_SESSION['id_formateur']);
            $formateur->setNomPrenom($_POST['nom_prenom']);
            $formateur->setEmail($_POST['email']);
            $formateur->setTelephone($_POST['telephone'] ?? '');
            $formateur->setAdresse($_POST['adresse'] ?? '');
            $formateur->setInformation($_POST['information'] ?? '');
            $formateur->setMotDePasse(sha1($_POST['mot_de_passe']));
            $formateur->setCMotDePasse(sha1($_POST['c_mot_de_passe']));

            

            // Gestion de l'upload de photo
            if (isset($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK) {
                $uploadDir = '../../FICHIER/IMAGES/';

                // Créer le dossier s'il n'existe pas
                if (!is_dir($uploadDir)) {
                    mkdir($uploadDir, 0777, true);
                }

                // Validation du type de fichier
                $allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
                $fileType = $_FILES['photo']['type'];

                if (!in_array($fileType, $allowedTypes)) {
                    produceError("Type de fichier non autorisé. Seuls JPEG, PNG et GIF sont acceptés.");
                    exit;
                }

                // Validation de la taille (5MB max)
                if ($_FILES['photo']['size'] > 5 * 1024 * 1024) {
                    produceError("La taille de l'image ne doit pas dépasser 5MB.");
                    exit;
                }

                // Générer un nom de fichier unique
                $extension = pathinfo($_FILES['photo']['name'], PATHINFO_EXTENSION);
                $fileName = time() . '_photo_.' . $extension;
                $uploadFile = $uploadDir . $fileName;

                if (move_uploaded_file($_FILES['photo']['tmp_name'], $uploadFile)) {
                    $formateur->setPhoto($fileName);
                } else {
                    produceError("Erreur lors de l'upload de la photo.");
                    exit;
                }
            }

            $modifierProfil = $db->modifierProfil($formateur);

            if ($modifierProfil) {
                produceResult("Modification effectuée avec succès");
            } else {
                produceError("Erreur lors de la modification du profil");
            }
            // }
        }
    } else {
        produceError("Le nom et l'email sont obligatoires");
    }
} else {
    produceError("Aucun formateur connecté");
}

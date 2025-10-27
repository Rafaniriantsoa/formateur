<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

require '../../config/config.php';
require '../../MODEL/DataLayerCours.php';
require '../../ENTITE/coursEntity.php';
require '../commun_service.php';

session_start();

if (!isset($_SESSION['id_formateur'])) {
    produceError("Pas de formateur connecté");
    exit();
}

$db = new DataLayerCours();

if (isset($_POST['titre']) && !empty($_POST['titre']) &&
    isset($_FILES['contenu']) && $_FILES['contenu']['error'] === UPLOAD_ERR_OK) {

    // Validation du PDF
    if ($_FILES['contenu']['type'] !== 'application/pdf') {
        produceError("Seuls les fichiers PDF sont autorisés pour le contenu");
        exit();
    }

    // Validation de la photo si elle est uploadée
    $photoFileName = '';
    if (isset($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK) {
        $allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        $maxFileSize = 5 * 1024 * 1024; // 5MB
        
        if (!in_array($_FILES['photo']['type'], $allowedImageTypes)) {
            produceError("Format d'image non autorisé. Utilisez JPEG, PNG, GIF ou WebP");
            exit();
        }
        
        if ($_FILES['photo']['size'] > $maxFileSize) {
            produceError("L'image ne doit pas dépasser 5MB");
            exit();
        }
        
        $photoExtension = strtolower(pathinfo($_FILES['photo']['name'], PATHINFO_EXTENSION));
        $photoFileName = time() . '_photo_' . '.' . $photoExtension;
        $photoUploadDir = "../../FICHIER/IMAGES/";
        $photoDestination = $photoUploadDir . $photoFileName;
        
        // Créer le dossier images s'il n'existe pas
        if (!is_dir($photoUploadDir)) {
            mkdir($photoUploadDir, 0755, true);
        }
    }

    // Préparer le fichier PDF
    $pdfFileName = time() . '_' . $_FILES['contenu']['name'];
    $pdfUploadDir = "../../FICHIER/PDF/";
    $pdfDestination = $pdfUploadDir . $pdfFileName;

    // Créer l'entité Cours
    $cours = new CoursEntity();
    $cours->setTitre($_POST['titre']);
    $cours->setDescription($_POST['description'] ?? '');
    $cours->setContenu($pdfFileName);
    $cours->setPhoto($photoFileName); // Ajouter la photo
    $cours->setIdFormateur($_SESSION['id_formateur']);

    $success = true;
    $errorMessage = "";

    // Upload du PDF
    if (!move_uploaded_file($_FILES['contenu']['tmp_name'], $pdfDestination)) {
        $success = false;
        $errorMessage = "Erreur lors de l'upload du PDF";
    }

    // Upload de la photo si elle existe
    if ($success && $photoFileName) {
        if (!move_uploaded_file($_FILES['photo']['tmp_name'], $photoDestination)) {
            $success = false;
            $errorMessage = "Erreur lors de l'upload de la photo";
            // Nettoyer le PDF déjà uploadé
            if (file_exists($pdfDestination)) {
                unlink($pdfDestination);
            }
        }
    }

    if ($success) {
        $result = $db->creationCours($cours);
        if ($result) {
            produceResult([
                'success' => true,
                'message' => 'Cours créé avec succès',
                'cours_id' => $result,
                'pdf_file' => $pdfFileName,
                'photo_file' => $photoFileName
            ]);
        } else {
            // Nettoyer les fichiers si l'insertion en BDD échoue
            if (file_exists($pdfDestination)) {
                unlink($pdfDestination);
            }
            if ($photoFileName && file_exists($photoDestination)) {
                unlink($photoDestination);
            }
            produceError("Erreur lors de la création du cours dans la base de données");
        }
    } else {
        produceError($errorMessage);
    }
} else {
    produceError("Le titre et le fichier PDF sont obligatoires");
}
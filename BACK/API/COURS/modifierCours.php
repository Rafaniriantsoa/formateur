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

if (isset($_POST['id']) && !empty($_POST['id']) &&
    isset($_POST['titre']) && !empty($_POST['titre'])) {

    // Récupérer les anciens noms de fichiers depuis le formulaire
    $anciennePhoto = $_POST['anciennePhoto'] ?? '';
    $ancienContenu = $_POST['ancienContenu'] ?? '';
    
    // Initialiser avec les anciennes valeurs (elles seront conservées si pas de nouveau fichier)
    $nouvellePhoto = $anciennePhoto;
    $nouveauContenu = $ancienContenu;

    $success = true;
    $erreurs = [];

    // ==================== GESTION DE LA PHOTO ====================
    if (isset($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK) {
        // Validation du type d'image
        $allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        $maxFileSize = 5 * 1024 * 1024; // 5MB
        
        if (!in_array($_FILES['photo']['type'], $allowedImageTypes)) {
            $erreurs[] = "Format d'image non autorisé. Utilisez JPEG, PNG, GIF ou WebP";
            $success = false;
        }
        
        if ($_FILES['photo']['size'] > $maxFileSize) {
            $erreurs[] = "L'image ne doit pas dépasser 5MB";
            $success = false;
        }

        if ($success) {
            // Supprimer l'ancienne photo si elle existe (seulement si on upload une nouvelle)
            if (!empty($anciennePhoto)) {
                $ancienCheminPhoto = "../../FICHIER/IMAGES/" . $anciennePhoto;
                if (file_exists($ancienCheminPhoto)) {
                    unlink($ancienCheminPhoto);
                }
            }

            // Upload de la nouvelle photo
            if ($success) {
                $photoExtension = strtolower(pathinfo($_FILES['photo']['name'], PATHINFO_EXTENSION));
                $nouvellePhoto = time() . '_photo_' . uniqid() . '.' . $photoExtension;
                $photoDestination = "../../FICHIER/IMAGES/" . $nouvellePhoto;

                // Créer le dossier si nécessaire
                if (!is_dir("../../FICHIER/IMAGES/")) {
                    mkdir("../../FICHIER/IMAGES/", 0755, true);
                }

                if (!move_uploaded_file($_FILES['photo']['tmp_name'], $photoDestination)) {
                    $erreurs[] = "Erreur lors de l'upload de la photo";
                    $success = false;
                    $nouvellePhoto = $anciennePhoto; // Revenir à l'ancienne en cas d'échec
                }
            }
        }
    } else {
        // Aucun nouveau fichier photo uploadé, on conserve l'ancienne
        $nouvellePhoto = $anciennePhoto;
    }

    // ==================== GESTION DU CONTENU PDF ====================
    if (isset($_FILES['contenu']) && $_FILES['contenu']['error'] === UPLOAD_ERR_OK) {
        // Validation du PDF
        $allowedPdfTypes = ['application/pdf'];
        $maxFileSize = 10 * 1024 * 1024; // 10MB
        
        if (!in_array($_FILES['contenu']['type'], $allowedPdfTypes)) {
            $erreurs[] = "Seuls les fichiers PDF sont autorisés pour le contenu";
            $success = false;
        }
        
        if ($_FILES['contenu']['size'] > $maxFileSize) {
            $erreurs[] = "Le PDF ne doit pas dépasser 10MB";
            $success = false;
        }

        if ($success) {
            // Supprimer l'ancien PDF si il existe (seulement si on upload un nouveau)
            if (!empty($ancienContenu)) {
                $ancienCheminPdf = "../../FICHIER/PDF/" . $ancienContenu;
                if (file_exists($ancienCheminPdf)) {
                   unlink($ancienCheminPdf);
                }
            }

            // Upload du nouveau PDF
            if ($success) {
                $pdfExtension = strtolower(pathinfo($_FILES['contenu']['name'], PATHINFO_EXTENSION));
                $nouveauContenu = time() . '_pdf_' . uniqid() . '.' . $pdfExtension;
                $pdfDestination = "../../FICHIER/PDF/" . $nouveauContenu;

                // Créer le dossier si nécessaire
                if (!is_dir("../../FICHIER/PDF/")) {
                    mkdir("../../FICHIER/PDF/", 0755, true);
                }

                if (!move_uploaded_file($_FILES['contenu']['tmp_name'], $pdfDestination)) {
                    $erreurs[] = "Erreur lors de l'upload du PDF";
                    $success = false;
                    $nouveauContenu = $ancienContenu; // Revenir à l'ancien en cas d'échec
                }
            }
        }
    } else {
        // Aucun nouveau fichier PDF uploadé, on conserve l'ancien
        $nouveauContenu = $ancienContenu;
    }

    // ==================== MISE À JOUR EN BASE DE DONNÉES ====================
    if ($success) {
        // Créer l'entité Cours mise à jour
        $cours = new CoursEntity();
        $cours->setId($_POST['id']);
        $cours->setTitre(trim($_POST['titre']));
        $cours->setDescription(isset($_POST['description']) ? trim($_POST['description']) : '');
        $cours->setContenu($nouveauContenu);
        $cours->setPhoto($nouvellePhoto);
        $cours->setIdFormateur($_SESSION['id_formateur']);

        // Appeler la méthode de modification
        $resultat = $db->modificationCours($cours);

        if ($resultat) {
            produceResult([
                'success' => true,
                'message' => 'Cours modifié avec succès',
                'status' => 200,
                'result' => [
                    'cours_id' => $resultat,
                    'nouvelle_photo' => $nouvellePhoto,
                    'nouveau_contenu' => $nouveauContenu,
                    'titre' => trim($_POST['titre']),
                    'description' => isset($_POST['description']) ? trim($_POST['description']) : '',
                    'photo_modifiee' => ($nouvellePhoto !== $anciennePhoto),
                    'contenu_modifie' => ($nouveauContenu !== $ancienContenu)
                ]
            ]);
        } else {
            // En cas d'échec de la base de données, nettoyer les nouveaux fichiers uploadés
            if ($nouvellePhoto !== $anciennePhoto && file_exists("../../FICHIER/IMAGES/" . $nouvellePhoto)) {
                unlink("../../FICHIER/IMAGES/" . $nouvellePhoto);
            }
            if ($nouveauContenu !== $ancienContenu && file_exists("../../FICHIER/PDF/" . $nouveauContenu)) {
                unlink("../../FICHIER/PDF/" . $nouveauContenu);
            }
            produceError("Erreur lors de la modification du cours dans la base de données");
        }
    } else {
        produceError("Erreurs lors de la modification: " . implode(', ', $erreurs));
    }
} else {
    produceError("L'ID et le titre du cours sont obligatoires");
}
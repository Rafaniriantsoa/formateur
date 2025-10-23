<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");


require '../../config/config.php';
require '../../MODEL/DataLayerChapitre.php';
require '../../ENTITE/chapitreEntity.php';
require '../commun_service.php';

session_start();

$db = new DataLayerChapitre();

if (isset($_SESSION['id_formateur'])) {

    if (isset($_SESSION['id_cours'])) {

        if (isset($_REQUEST['id']) && !empty($_REQUEST['id'])) {


            if (isset($_REQUEST['titre']) && !empty($_REQUEST['titre'])) {

                if (isset($_REQUEST['contenu']) && !empty($_REQUEST['contenu'])) {

                    // $_SESSION['id'] = $_REQUEST['id'];

                    $chapitre = new ChapitreEntity();

                    $chapitre->setId($_REQUEST['id']);

                    $chapitre->setIdCours($_SESSION['id_cours']);

                    $chapitre->setIdFormateur($_SESSION['id_formateur']);

                    $chapitre->setTitre($_REQUEST['titre']);

                    $chapitre->setContenu($_REQUEST['contenu']);

                    $dataAuth = $db->modificationChapitre($chapitre);

                    if ($dataAuth) {
                        produceResult($dataAuth);
                    }
                } else {
                    produceError("Veuillez ajouter le contenu de votre chapitre ! ");
                }

            } else {
                produceError("Veuillez saisir un titre ! ");
            }

        } else {
            produceError("Imporssible de créer ce chapitre");
        }

    } else {
        produceError("Pas de cours selectionné");
    }
} else {
    produceError("Pas de formateur connecté");
}

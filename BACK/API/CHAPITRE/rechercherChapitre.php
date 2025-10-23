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

        if (isset($_REQUEST['recherche_titre_chapitre']) && !empty($_REQUEST['recherche_titre_chapitre'])) {

            $chapitre = new ChapitreEntity();

            $chapitre->setTitre($_REQUEST['recherche_titre_chapitre']);

            $chapitre->setIdCours($_SESSION['id_cours']);

            $chapitre->setIdFormateur($_SESSION['id_formateur']);


            $dataAuth = $db->rechercheChapitre($chapitre);

            if ($dataAuth) {
                produceResult($dataAuth);
            } else {
                produceResult("Recherche introuvable");
            }
        } else {

            $chapitre = new ChapitreEntity();

            $chapitre->setIdCours($_SESSION['id_cours']);

            $chapitre->setIdFormateur($_SESSION['id_formateur']);

            $dataAuth = $db->listerChapitre($chapitre);

            if ($dataAuth) {
                produceResult($dataAuth);
            }
        }
    } else {
        produceError("Pas de cours selectionné");
    }
} else {
    produceError("Pas de formateur connecté");
}


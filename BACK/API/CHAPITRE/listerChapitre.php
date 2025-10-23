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

        $chapitre = new ChapitreEntity();

        $chapitre->setIdCours($_SESSION['id_cours']); // tsy miankina @ requête fa efa vonona

        $chapitre->setIdFormateur($_SESSION['id_formateur']); // tsy miankina @ requête fa efa vonona

        $dataAuth = $db->listerChapitre($chapitre);

        if ($dataAuth) {
            produceResult($dataAuth);
        }

    } else {
        produceError("Pas de cours selectionné");
    }

} else {
    produceError("Pas de formateur connecté");
}

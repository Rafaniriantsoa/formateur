<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");


require '../../config/config.php';
require '../../MODEL/DataLayerCours.php';
require '../../ENTITE/coursEntity.php';
require '../commun_service.php';

session_start();

$db = new DataLayerCours();

if (isset($_SESSION['id_formateur'])) {

    if (isset($_REQUEST['recherche_titre_cours']) && !empty($_REQUEST['recherche_titre_cours'])) {

        $cours = new CoursEntity();

        $cours->setTitre($_REQUEST['recherche_titre_cours']);

        $cours->setIdFormateur($_SESSION['id_formateur']);


        $dataAuth = $db->rechercheCours($cours);

        if ($dataAuth) {
            produceResult($dataAuth);
        } else {
            produceResult("Recherche introuvable");
        }
    } else {

        $cours = new CoursEntity();

        $cours->setIdFormateur($_SESSION['id_formateur']);

        $dataAuth = $db->listerCours($cours);

        if ($dataAuth) {
            produceResult($dataAuth);
        }
    }
} else {
    produceError("Pas de formateur connecté");
}

<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");


require '../../config/config.php';
require '../../MODEL/DataLayerCours.php';
require '../../ENTITE/coursEntity.php';
require '../commun_service.php';

session_start();

$db = new DataLayerCours();

if (isset($_SESSION['id_formateur'])) {

    if (isset($_REQUEST['id']) && !empty($_REQUEST['id'])) {

        $_SESSION['id_cours'] = $_REQUEST['id'];

        $cours = new CoursEntity();

        $cours->setId($_SESSION['id_cours']);

        $cours->setIdFormateur($_SESSION['id_formateur']);

        $dataAuth = $db->suppressionCours($cours);

        if ($dataAuth) {
            produceResult("Suppression avec succès");
        }

    } else {
        produceError('Impossible de supprimer ce cours !');
    }
} else {
    produceError("Pas de formateur connecté");
}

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


    $cours = new CoursEntity();

    $cours->setIdFormateur($_SESSION['id_formateur']);
    
    $dataAuth = $db->listerCours($cours);

    if ($dataAuth) {
        produceResult($dataAuth);
    }else{
        produceResult("Pas de cours créés");
    }

} else {
    produceError("Pas de formateur connecté");
}

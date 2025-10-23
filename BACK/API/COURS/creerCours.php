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

    if (isset($_REQUEST['titre']) && !empty($_REQUEST['titre'])) {
        
        $cours = new CoursEntity();
        
        $cours->setTitre($_REQUEST['titre']);
        
        $cours->setDescription($_REQUEST['description']);

        $cours->setIdFormateur($_SESSION['id_formateur']); // tsy miankina @ requete fa efa vonona


        $dataAuth = $db->creationCours($cours);

        if ($dataAuth) {
            produceResult($dataAuth);
        }

    } else {
        produceError("Veuillez saisir un titre ! ");
    }
} else {
    produceError("Pas de formateur connecte");
}

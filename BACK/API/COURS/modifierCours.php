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

    if (isset($_REQUEST['id']) && !empty($_REQUEST['id'])) {


        if (isset($_REQUEST['titre']) && !empty($_REQUEST['titre'])) {
        
            $_SESSION['id_cours'] = $_REQUEST['id'];

            $cours = new CoursEntity();

            $cours->setId($_SESSION['id_cours']);

            $cours->setIdFormateur($_SESSION['id_formateur']);

            $cours->setTitre($_REQUEST['titre']);

            $cours->setDescription($_REQUEST['description']);

            $dataAuth = $db->modificationCours($cours);

            if ($dataAuth) {
                produceResult($dataAuth);
            }

        } else {
            produceError("Veuillez saisir un titre ! ");
        }

    } else {
        produceError('Impossible de modifier ce cours !');
    }

} else {
    produceError("Pas de formateur connecté");
}

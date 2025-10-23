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

        if (isset($_REQUEST['titre']) && !empty($_REQUEST['titre'])) {

            if (isset($_REQUEST['contenu']) && !empty($_REQUEST['contenu'])) {
               
                $cours = new ChapitreEntity();

                $cours->setTitre($_REQUEST['titre']);

                $cours->setContenu($_REQUEST['contenu']);
                
                $cours->setIdCours($_SESSION['id_cours']); // tsy miankina @ requête fa efa vonona

                $cours->setIdFormateur($_SESSION['id_formateur']); // tsy miankina @ requête fa efa vonona

                $dataAuth = $db->creationChapitre($cours);

                if ($dataAuth) {
                    produceResult($dataAuth);
                }

            }else {
                produceError("Veuillez ajouter le contenu de votre chapitre ! ");
            }

        } else {
            produceError("Veuillez saisir un titre ! ");
        }
    } else {
        produceError("Imporssible de créer ce chapitre");
    }
} else {
    produceError("Pas de formateur connecté");
}

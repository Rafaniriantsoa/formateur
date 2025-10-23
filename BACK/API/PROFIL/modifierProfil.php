<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");

require '../../CONFIG/config.php';
require '../../MODEL/DataLayerProfil.php';
require '../../ENTITE/formateurEntity.php';
require '../commun_service.php';

session_start();

$db = new DataLayerProfil();


if (isset($_SESSION['id_formateur'])) {


    if (
        isset($_REQUEST['nom_prenom']) && !empty($_REQUEST['nom_prenom']) &&
        isset($_REQUEST['email']) && !empty($_REQUEST['email'])
    ) {
        if ($_REQUEST['mot_de_passe'] !== $_REQUEST['c_mot_de_passe']) {
            produceError("Vérifier bien le mot de passe et la confiramtion du mot de passe !");
        }else {


            $formateur = new FormateurEntity();

            $formateur->setId($_SESSION['id_formateur']);

            $formateur->setNomPrenom($_REQUEST['nom_prenom']);

            $formateur->setEmail($_REQUEST['email']);

            // $formateur->setPhoto($_REQUEST['photo']);

            $formateur->setTelepphone($_REQUEST['telephone']);

            $formateur->setAdresse($_REQUEST['adresse']);

            $formateur->setInformation($_REQUEST['information']);

            $formateur->setMotDePasse(sha1($_REQUEST['mot_de_passe']));

            $formateur->setCMotDePasse(sha1($_REQUEST['c_mot_de_passe']));

            $modifierProfil = $db->modifierProfil($formateur);

           produceResult("Modification avecooo succès"); // io no alefa an @ API
        }
    } else {
        produceError("Votre nom et email sont obligatoire"); // io no alefa any @ API
    }
} else {
    produceError("Pas de formateur connecté"); // io no alefa any @ API
}

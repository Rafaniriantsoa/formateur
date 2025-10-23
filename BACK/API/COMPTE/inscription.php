<?php
header("content-type: application/json charset=utf-8");
header("Access-Control-Allow-Origin: http://127.0.0.1:5500");

require '../../CONFIG/config.php';
require '../../MODEL/DataLayerCompte.php';
require '../../ENTITE/formateurEntity.php';
require '../commun_service.php';

session_start();

$db = new DataLayerCompte();


if (
    isset($_REQUEST['nom_prenom']) && !empty(formater($_REQUEST['nom_prenom'])) &&
    isset($_REQUEST['email']) && !empty(formater($_REQUEST['email'])) &&
    isset($_REQUEST['mot_de_passe']) && !empty($_REQUEST['mot_de_passe']) &&
    isset($_REQUEST['c_mot_de_passe']) && !empty($_REQUEST['c_mot_de_passe'])
) {
    if ($_REQUEST['mot_de_passe'] == $_REQUEST['c_mot_de_passe']) {


        $formateur = new FormateurEntity();
        $formateur->setNomPrenom($_REQUEST['nom_prenom']);
        $formateur->setEmail($_REQUEST['email']);
        $formateur->setMotDePasse($_REQUEST['mot_de_passe']);
        $formateur->setCMotDePasse($_REQUEST['c_mot_de_passe']);
        $formateur->setPhoto($_REQUEST['photo']);

        $dataFormateur = $db->siFormateurExiste($formateur);

        if ($dataFormateur) {
            produceError("Ce compte existe déjà ! ");
        } else {

            $db->creationCompte($formateur);

            $connexion = $db->connexion($formateur);

            if (isset($connexion[0])) // maka ny formateur 
            {
                $idFormateur = $connexion[0]->id; // maka ny id an'i formateur izay connecté eo
                $_SESSION['id_formateur'] = $idFormateur; // ampidirina anaty variable globale SESSION ny id an'i formateur izay connecté eo
                produceResult(null); // io no alefa an @ API
            }
        }
    } else {
        produceError("Vérifier bien le mot de passe et la confiramtion du mot de passe !");
    }
} else {
    produceError("Veuillez remplir tous les champs ! ");
}

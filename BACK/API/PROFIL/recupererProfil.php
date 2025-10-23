<?php
header("content-type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true"); 
require '../../CONFIG/config.php';
require '../../MODEL/DataLayerProfil.php';
require '../../ENTITE/formateurEntity.php';
require '../commun_service.php';

session_start();

$db = new DataLayerProfil();

if (isset($_SESSION['id_formateur'])) {
    $formateur = new FormateurEntity();
    $formateur->setId($_SESSION['id_formateur']);
    $recupererProfil = $db->recuperProfil($formateur);
    produceResult($recupererProfil);
} else {
    produceError("Pas de formateur connecté");
}
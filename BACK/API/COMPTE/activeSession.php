<?php

$origin = 'http://localhost:5173';

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: $origin");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

require '../../config/config.php';
require '../../model/DataLayer.php';
require '../../entity/formateurEntity.php';
require '../commun_service.php';

session_start(); 


if (isset($_SESSION['id_formateur'])) {

    $formateur = new FormateurEntity();
    $formateur->setId($_SESSION['id_formateur']);
    $res = $db->getFormateurActif($formateur);

    produceResult($res);

} else {
    produceError("Pas de session active");
}

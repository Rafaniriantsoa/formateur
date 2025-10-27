<?php
// var_dump($_REQUEST);
// var_dump($_FILES);
// $tab = [
//     'nom' => $_REQUEST['nom'],
//     'photo' =>$_FILES['photo']['name']
// ];

// var_dump($tab);

header("content-type: application/json charset=utf-8");
header("Access-Control-Allow-Origin: http://127.0.0.1:5500");
require '../../CONFIG/config.php';
require '../../MODEL/DataLayerCompte.php';
require '../../ENTITE/formateurEntity.php';
require '../commun_service.php';

if (isset($_FILES) && is_array($_FILES)) {

    if (isset($_FILES['photo']['name'])) {

        $dirImage = "../../FICHIER/PHOTO/" . $_FILES['photo']['name'];
        $save = move_uploaded_file($_FILES['photo']['tmp_name'], $dirImage);
        if ($save) {
            $formateur->setPhoto($_FILES['photo']['name']);
            produceResult($_FILES);
        } else {
            $formateur->setPhoto('');
            produceError("Problème de stockage de l'image");
        }
    } else {
        produceError("Fichier incorrect !");
    }
}

<?php


if(isset($_REQUEST['photo']) && !empty($_REQUEST['photo'])){
    $urlImage = "../../FICHIER/PHOTO/".$_REQUEST['photo'];
    if(file_exists($urlImage)){
        unlink($urlImage);
        produceResult("Suppression de l'image réussie ! ") ; 
    }else{
        produceError("L'image n'existe pas sur le serveur") ;
    }
}


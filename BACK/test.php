<?php
require './CONFIG/config.php';
require './MODEL/DataLayerChapitre.php';
require './ENTITE/chapitreEntity.php';

session_start();

$db = new DataLayerChapitre();

$chapitre = new ChapitreEntity();

// $cours->setTitre('titre_du_cours');
// $cours->setIdFormateur($_SESSION['id_formateur']);

// $chapitre->setTitre("chapitre 1 changé");
// $chapitre->setContenu("contenu du chapitre 1 changé");
$chapitre->setId(3);
$chapitre->setIdCours($_SESSION['id_cours']);
$chapitre->setIdFormateur($_SESSION['id_formateur']);

$x = $db->suppressionChapitre($chapitre);
var_dump($x);

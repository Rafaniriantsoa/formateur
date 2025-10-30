<?php
require './CONFIG/config.php';
require './MODEL/DataLayerQuiz.php';

session_start();

$db = new DataLayerQuiz();

$quiz = new quizEntity();


$quiz->setTitre("titre du quiz");
$quiz->setIdCours(2);

$db->creationQuiz($quiz);
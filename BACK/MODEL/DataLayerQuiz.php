<?php

class DataLayerQuiz
{
    private $connexion;

    function __construct()
    {
        $dsn = 'mysql:host=' . HOST . ';dbname=' . DB_NAME;

        try {

            $this->connexion = new PDO($dsn, USERNAME, PASSWORD);
        } catch (PDOException $th) {

            echo $th->getMessage();
        }
    }


    function creationQuiz(quizEntity $quiz)
    {
        $sql = "INSERT INTO `plateforme`.`quiz`(`titre`, `id_cours`)
                VALUES(:titre, :id_cours)";

        try {

            $result = $this->connexion->prepare($sql);

            $data = $result->execute(
                [
                    ':titre' => $quiz->getTitre(),

                    ':id_courss' => $quiz->getIdCours(),
                ]
            );

            if ($data) {
                return TRUE;
            } else {
                return FALSE;
            }
        } catch (PDOException $e) {
            return NULL;
        }
    }

    // // LISTE DES COURS POUR LE FORMATEUR CONNECTE
    // function listerCours(CoursEntity $cours)
    // {

    //     $sql = "SELECT * FROM `plateforme`.`cours` WHERE id_formateur = :id_formateur ORDER BY id DESC";

    //     try {
    //         $result = $this->connexion->prepare($sql);

    //         $result->execute(
    //             [
    //                 ':id_formateur' => $cours->getIdFormateur()
    //             ]
    //         );

    //         $coursList = [];

    //         while ($data = $result->fetch(PDO::FETCH_OBJ)) {

    //             $cours = new CoursEntity();

    //             $cours->setId($data->id);

    //             $cours->setTitre($data->titre);

    //             $cours->setDescription($data->description);

    //             $cours->setIdFormateur($data->id_formateur);

    //             $cours->setContenu($data->contenu);

    //             $cours->setPhoto($data->photo);

    //             $coursList[] = $cours;
    //         }

    //         if ($coursList) {
    //             return $coursList;
    //         } else {
    //             return FALSE;
    //         }
    //     } catch (PDOException $e) {
    //         return NULL;
    //     }
    // }


    // MODIFICATION DU COURS
    // function modificationCours(CoursEntity $cours)
    // {

    //     $sql =

    //         "UPDATE `plateforme`.`cours` SET" .

    //         " titre = " . "'" . $cours->getTitre() . "'," .

    //         " description = " . "'" . $cours->getDescription() . "'," .

    //         " contenu = " . "'" . $cours->getContenu() . "'," .

    //         " photo = " . "'" . $cours->getPhoto() . "'" .

    //         " WHERE id = " . "'" . $cours->getId() . "'" .

    //         " AND id_formateur = " . $cours->getIdFormateur();

    //     try {

    //         $result = $this->connexion->prepare($sql);

    //         $data = $result->execute();

    //         if ($data) {
    //             return TRUE;
    //         } else {
    //             return FALSE;
    //         }
    //     } catch (PDOException $e) {
    //         return NULL;
    //     }
    // }

    // SUPPRESSION DU COURS
    // function suppressionCours(CoursEntity $cours)
    // {
    //     $sql = "DELETE FROM `plateforme`.`cours` WHERE id = " . $cours->getId() . " AND id_formateur = " . $cours->getIdFormateur();

    //     try {
    //         $result = $this->connexion->prepare($sql);

    //         $remove = $result->execute();

    //         if ($remove) {
    //             return TRUE;
    //         } else {
    //             return FALSE;
    //         }
    //     } catch (PDOException $e) {
    //         return NULL;
    //     }
    // }


    // RECHERCHE DU COURS
    // function rechercheCours(CoursEntity $cours)
    // {

    //     $sql = "SELECT * FROM `plateforme`.`cours` WHERE titre LIKE :titre AND id_formateur = :id_formateur ORDER BY id DESC";

    //     try {
    //         $result = $this->connexion->prepare($sql);
    //         $titreRecherche = $cours->getTitre();
    //         $result->execute(
    //             [
    //                 ':id_formateur' => $cours->getIdFormateur(),
    //                 ':titre' => "$titreRecherche%"
    //             ]
    //         );

    //         $coursList = [];

    //         while ($data = $result->fetch(PDO::FETCH_OBJ)) {

    //             $cours = new CoursEntity();

    //             $cours->setId($data->id);

    //             $cours->setTitre($data->titre);

    //             $cours->setDescription($data->description);

    //             $cours->setIdFormateur($data->id_formateur);

    //             $coursList[] = $cours;
    //         }

    //         if ($coursList) {
    //             return $coursList;
    //         } else {
    //             return FALSE;
    //         }
    //     } catch (PDOException $e) {
    //         return NULL;
    //     }
    // }

    // CHOISIR UN COURS
    // function choisirCours(CoursEntity $cours)
    // {

    //     $sql = "SELECT * FROM `plateforme`.`cours` WHERE id = :id AND id_formateur = :id_formateur";

    //     try {
    //         $result = $this->connexion->prepare($sql);

    //         $result->execute(
    //             [
    //                 ':id' => $cours->getId(),
    //                 ':id_formateur' => $cours->getIdFormateur(),
    //             ]
    //         );

    //         $coursList = [];

    //         while ($data = $result->fetch(PDO::FETCH_OBJ)) {

    //             $cours = new CoursEntity();

    //             $cours->setId($data->id);

    //             $cours->setTitre($data->titre);

    //             $cours->setDescription($data->description);

    //             $cours->setIdFormateur($data->id_formateur);

    //             $coursList[] = $cours;
    //         }

    //         if ($coursList) {
    //             return $coursList;
    //         } else {
    //             return FALSE;
    //         }
    //     } catch (PDOException $e) {
    //         return NULL;
    //     }
    // }
}

<?php

class DataLayerChapitre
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


    // CREATION DU CHAPITRE
    function creationChapitre(ChapitreEntity $chapitre)
    {
        $sql = "INSERT INTO `plateforme`.`chapitre`(`titre`, `contenu`, `id_cours` ,`id_formateur`)
                VALUES(:titre, :contenu, :id_cours, :id_formateur)";

        try {

            $result = $this->connexion->prepare($sql);

            $data = $result->execute(
                [
                    ':titre' => $chapitre->getTitre(),

                    ':contenu' => $chapitre->getContenu(),

                    ':id_cours' => $chapitre->getIdCours(),

                    ':id_formateur' => $chapitre->getIdFormateur(),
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

    // // LISTE DES CHAPITRE D'UN COURS POUR LE FORMATEUR CONNECTE
    function listerChapitre(ChapitreEntity $chapitre)
    {

        $sql = "SELECT * FROM `plateforme`.`chapitre` WHERE id_cours = :id_cours AND id_formateur = :id_formateur ORDER BY id DESC";

        try {
            $result = $this->connexion->prepare($sql);

            $result->execute(
                [
                    ':id_cours' => $chapitre->getIdCours(),
                    ':id_formateur' => $chapitre->getIdFormateur(),
                ]
            );

            $chapitreList = [];

            while ($data = $result->fetch(PDO::FETCH_OBJ)) {

                $chapitre = new ChapitreEntity();

                $chapitre->setId($data->id);

                $chapitre->setTitre($data->titre);

                $chapitre->setContenu($data->contenu);

                $chapitre->setIdCours($data->id_cours);

                $chapitre->setIdFormateur($data->id_formateur);

                $chapitreList[] = $chapitre;
            }

            if ($chapitreList) {
                return $chapitreList;
            } else {
                return FALSE;
            }
        } catch (PDOException $e) {
            return NULL;
        }
    }


    // MODIFICATION DU CHAPITRE D'UN COURS POUR LE FORMATEUR CONNECTE
    function modificationChapitre(ChapitreEntity $chapitre)
    {

        $sql =

            "UPDATE `plateforme`.`chapitre` SET" .

            " titre = " . "'" . $chapitre->getTitre() . "'," .

            " contenu = " . "'" . $chapitre->getContenu() . "'" .

            " WHERE id = " . "'" . $chapitre->getId() . "'" .

            " AND id_cours = " . "'" . $chapitre->getIdCours() . "'" .

            " AND id_formateur = " . $chapitre->getIdFormateur();

        try {

            $result = $this->connexion->prepare($sql);

            $data = $result->execute();

            if ($data) {
                return TRUE;
            } else {
                return FALSE;
            }
        } catch (PDOException $e) {
            return NULL;
        }
    }

    // SUPPRESSION DU CHAPITRE D'UN COURS POUR LE FORMATEUR CONNECTE
    function suppressionChapitre(ChapitreEntity $chapitre)
    {
        $sql = "DELETE FROM `plateforme`.`chapitre` WHERE id = " . $chapitre->getId() . " AND id_cours = " . $chapitre->getIdCours() . " AND id_formateur = " . $chapitre->getIdFormateur();

        try {

            $result = $this->connexion->prepare($sql);

            $remove = $result->execute();

            if ($remove) {
                return TRUE;
            } else {
                return FALSE;
            }
        } catch (PDOException $e) {
            return NULL;
        }
    }


    // RECHERCHE DU CHAPITRE DANS UN COURS
    function rechercheChapitre(ChapitreEntity $chapitre)
    {

        $sql = "SELECT * FROM `plateforme`.`chapitre` WHERE titre LIKE :titre AND id_cours = :id_cours AND id_formateur = :id_formateur ORDER BY id DESC";

        try {

            $result = $this->connexion->prepare($sql);

            $titreRecherche = $chapitre->getTitre();

            $result->execute(
                [
                    ':id_cours' => $chapitre->getIdCours(),
                    ':id_formateur' => $chapitre->getIdFormateur(),
                    ':titre' => "$titreRecherche%"
                ]
            );

            $chapitreList = [];

            while ($data = $result->fetch(PDO::FETCH_OBJ)) {

                $chapitre = new ChapitreEntity();

                $chapitre->setId($data->id);

                $chapitre->setTitre($data->titre);

                $chapitre->setContenu($data->contenu);

                $chapitre->setIdCours($data->id_cours);

                $chapitre->setIdFormateur($data->id_formateur);

                $chapitreList[] = $chapitre;
            }

            if ($chapitreList) {
                return $chapitreList;
            } else {
                return FALSE;
            }
        } catch (PDOException $e) {
            return NULL;
        }
    }

    // CHOISIR UN CHAPITRE DANS UN COURS
    function choisirChapitre(ChapitreEntity $chapitre)
    {

        $sql = "SELECT * FROM `plateforme`.`chapitre` WHERE id = :id AND id_cours = :id_cours AND id_formateur = :id_formateur";

        try {
            $result = $this->connexion->prepare($sql);

            $result->execute(
                [
                    ':id' => $chapitre->getId(),
                    ':id_cours' => $chapitre->getIdCours(),
                    ':id_formateur' => $chapitre->getIdFormateur(),
                ]
            );

            $chapitreList = [];

            while ($data = $result->fetch(PDO::FETCH_OBJ)) {

                $chapitre = new ChapitreEntity();

                $chapitre->setId($data->id);

                $chapitre->setTitre($data->titre);

                $chapitre->setContenu($data->contenu);

                $chapitre->setIdCours($data->id_cours);

                $chapitre->setIdFormateur($data->id_formateur);

                $chapitreList[] = $chapitre;
            }

            if ($chapitreList) {
                return $chapitreList;
            } else {
                return FALSE;
            }
        } catch (PDOException $e) {
            return NULL;
        }
    }
}

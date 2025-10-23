<?php

class DataLayerCompte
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


    // CREATION DU COMPTE FORMATEUR
    function creationCompte(FormateurEntity $formateur)
    {
        $sql = "INSERT INTO `plateforme`.`formateur`(`nom_prenom`, `email`, `mot_de_passe`, `c_mot_de_passe`, `photo`)
                VALUES(:nom_prenom, :email, :mot_de_passe, :c_mot_de_passe, :photo)";

        try {

            $result = $this->connexion->prepare($sql);

            $data = $result->execute(
                [
                    ':nom_prenom' => $formateur->getNomPrenom(),

                    ':email' => $formateur->getEmail(),

                    ':mot_de_passe' => sha1($formateur->getMotDePasse()),

                    ':c_mot_de_passe' => sha1($formateur->getCMotDePasse()),

                    ':photo' => $formateur->getPhoto()
                ]
            );

            if ($data) {
                return TRUE;
            } else {
                return FALSE;
            }

            // var_dump($data);
        } catch (PDOException $e) {
            return NULL;
        }
    }

    // TESTER L'EXISTANCE DU COMPTE FORMATEUR
    function siFormateurExiste(FormateurEntity $formateur)
    {
        $sql = "SELECT * FROM `plateforme`.`formateur` WHERE email = :email";

        try {

            $result = $this->connexion->prepare($sql);

            $result->execute(
                [
                    ':email' => $formateur->getEmail()
                ]
            );

            $formateurs = [];

            while ($data = $result->fetch(PDO::FETCH_OBJ)) {

                $formateur = new FormateurEntity();

                $formateur->setEmail($data->email);

                $formateurs[] = $formateur;
            }

            if ($formateurs) {
                return TRUE;
            } else {
                return FALSE;
            }
        } catch (PDOException $e) {
            return NULL;
        }
    }


    // LOGIN FORMATEUR
    function connexion(FormateurEntity $formateur)
    {
        $sql = "SELECT * FROM `plateforme`.`formateur` WHERE email = :email AND mot_de_passe = :mot_de_passe";

        try {

            $result = $this->connexion->prepare($sql);

            $result->execute(
                [
                    ':email' => $formateur->getEmail(),
                    ':mot_de_passe' => sha1($formateur->getMotDePasse())
                ]
            );

            $formateurs = [];

            while ($data = $result->fetch(PDO::FETCH_OBJ)) {

                $formateur = new FormateurEntity();

                $formateur->setId($data->id);

                $formateur->setNomPrenom($data->nom_prenom);

                $formateur->setEmail($data->email);

                // $formateur->setMotDePasse($data->mot_de_passe);

                $formateurs[] = $formateur;
            }

            if ($formateurs) {
                return $formateurs;
            } else {
                return FALSE;
            }
        } catch (PDOException $e) {
            return NULL;
        }
    }

    // // // READ
    // function getFormateur()
    // {

    //     $sql = "SELECT * FROM `plateforme`.`formateur`";

    //     try {
    //         $result = $this->connexion->prepare($sql);

    //         $result->execute();

    //         $formateurs = [];

    //         while ($data = $result->fetch(PDO::FETCH_OBJ)) {

    //             $formateur = new FormateurEntity();

    //             $formateur->setId($data->id);

    //             $formateur->setNomPrenom($data->nom_prenom);

    //             $formateur->setEmail($data->email);

    //             $formateur->setMotDePasse($data->mot_de_passe);

    //             $formateurs[] = $formateur;
    //         }

    //         if ($formateurs) {
    //             return $formateurs;
    //         } else {
    //             return FALSE;
    //         }
    //     } catch (PDOException $e) {
    //         return NULL;
    //     }
    // }
    // // // FORMATEUR ACTIF
    // function getFormateurActif(FormateurEntity $formateur)
    // {
    //     $sql = "SELECT * FROM `plateforme`.`formateur` WHERE id = " . $formateur->getId();

    //     try {
    //         $result = $this->connexion->prepare($sql);

    //         $result->execute();

    //         $formateurs = [];

    //         while ($data = $result->fetch(PDO::FETCH_OBJ)) {

    //             $formateur = new FormateurEntity();

    //             $formateur->setId($data->id);

    //             $formateur->setNomPrenom($data->nom_prenom);

    //             $formateur->setEmail($data->email);

    //             $formateurs[] = $formateur;
    //         }

    //         if ($formateurs) {
    //             return $formateurs;
    //         } else {
    //             return FALSE;
    //         }
    //     } catch (PDOException $e) {
    //         return NULL;
    //     }
    // }
    // // UPDATE
    // function updateFormateur(FormateurEntity $formateur)
    // {

    //     $sql =

    //         "UPDATE `plateforme`.`formateur` SET" .

    //         " nom_prenom = " . "'" . $formateur->getNomPrenom() . "'," .

    //         " email = " . "'" . $formateur->getEmail() . "'," .

    //         " mot_de_passe = " . "'" . $formateur->getMotDePasse() . "'," .

    //         " WHERE id = " . $formateur->getId();

    //     try {

    //         echo $sql;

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

    // // // DELETE
    // function deleteFormateur(FormateurEntity $formateur)
    // {
    //     $sql = "DELETE FROM `plateforme`.`formateur` WHERE id = " . $formateur->getId();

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

    //     // echo $sql;

    // }

    

    // // __________________________________________________

    // // COURS

    // // CREATE COURS
    // function createCours(CoursEntity $cours)
    // {
    //     $sql = "INSERT INTO `plateforme`.`cours`(`titre`, `description`, `id_formateur`)
    //             VALUES(:titre, :description, :id_formateur)";

    //     try {

    //         $result = $this->connexion->prepare($sql);

    //         $data = $result->execute(
    //             [
    //                 ':titre' => $cours->getTitre(),
    //                 ':description' => $cours->getDescription(),
    //                 ':id_formateur' => $cours->getIdFormateur(),
    //             ]

    //         );


    //         if ($data) {
    //             return TRUE;
    //         } else {
    //             return FALSE;
    //         }

    //         // var_dump($data);
    //     } catch (PDOException $e) {
    //         return NULL;
    //     }
    // }


    // // LISTE DES COURS

    // // // READ
    // function listeCours(CoursEntity $cours)
    // {
    //     // if (isset($_SESSION['id_formateur'])) {

    //     $sql = "SELECT * FROM `plateforme`.`cours` WHERE id_formateur = :id_formateur  ORDER BY id DESC";
    //     // }


    //     try {
    //         $result = $this->connexion->prepare($sql);

    //         $result->execute(
    //             [
    //                 ':id_formateur' => $_SESSION['id_formateur']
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







    // // CREATE CHAPITRE
    // function createChapitre(ChapitreEntity $chapitre)
    // {
    //     $sql = "INSERT INTO `plateforme`.`chapitre`(`titre`, `contenu`,`id_cours` , `id_formateur`)
    //             VALUES(:titre, :contenu, :id_cours, :id_formateur)";

    //     try {

    //         $result = $this->connexion->prepare($sql);

    //         $data = $result->execute(
    //             [
    //                 ':titre' => $chapitre->getTitre(),

    //                 ':contenu' => $chapitre->getContenu(),

    //                 ':id_cours' => $chapitre->getIdCours(),

    //                 ':id_formateur' => $chapitre->getIdFormateur(),
    //             ]

    //         );


    //         if ($data) {
    //             return TRUE;
    //         } else {
    //             return FALSE;
    //         }

    //         // var_dump($data);
    //     } catch (PDOException $e) {
    //         return NULL;
    //     }
    // }

    // // CREATE CHAPITRE
    // function avantCreateChapitre(CoursEntity $cours)
    // {
    //     $sql = "SELECT * FROM `plateforme`.`cours` WHERE id = :id AND id_formateur = :id_formateur";


    //     try {
    //         $result = $this->connexion->prepare($sql);

    //         $result->execute(
    //             [
    //                 ':id' => $_SESSION['id_cours'],
    //                 ':id_formateur' => $_SESSION['id_formateur']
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

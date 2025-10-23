<?php

class DataLayerProfil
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


    // RECUPER LE PROFIL DU FORMATEUR
    function recuperProfil(FormateurEntity $formateur)
    {
        $sql = "SELECT * FROM `plateforme`.`formateur` WHERE id = :id";

        try {

            $result = $this->connexion->prepare($sql);

            $result->execute(
                [
                    ':id' => $formateur->getId()
                ]
            );

            $formateurs = [];

            while ($data = $result->fetch(PDO::FETCH_OBJ)) {

                $formateur = new FormateurEntity();

                $formateur->setId($data->id);
                $formateur->setNomPrenom($data->nom_prenom);
                $formateur->setEmail($data->email);
                // $formateur->setPhoto($data->photo);
                $formateur->setInformation($data->information);
                $formateur->setTelepphone($data->telephone);
                $formateur->setAdresse($data->adresse);
                // $formateur->setMotDePasse($data->mot_de_passe);
                // $formateur->setCMotDePasse($data->c_mot_de_passe);

                $formateurs[] = $formateur;
            }

            if ($formateurs) {
                return $formateur;
            } else {
                return FALSE;
            }
        } catch (PDOException $e) {
            return NULL;
        }
    }


    // MODIFIER LE PROFIL DU FORMATEUR
    function modifierProfil(FormateurEntity $formateur)
    {

        $sql =

            "UPDATE `plateforme`.`formateur` SET" .

            " nom_prenom = " . "'" . $formateur->getNomPrenom() . "'," .

            " information = " . "'" . $formateur->getInformation() . "'," .

            " telephone = " . "'" . $formateur->getTelepphone() . "'," .

            " adresse = " . "'" . $formateur->getAdresse() . "'," .

            " email = " . "'" . $formateur->getEmail() . "'," .

            " mot_de_passe = " . "'" . $formateur->getMotDePasse() . "'," .

            " c_mot_de_passe = " . "'" . $formateur->getCMotDePasse() . "'" .
            
            " WHERE id = " . $formateur->getId();

        try {
            // echo $sql;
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

}

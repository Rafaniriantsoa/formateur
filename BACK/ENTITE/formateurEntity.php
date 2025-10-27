<?php

class FormateurEntity
{
    function __construct() {}

    public  $id;

    public  $nom_prenom;

    public  $email;

    public  $mot_de_passe;

    public  $c_mot_de_passe;

    public  $photo;

    public  $information;

    public $telephone;

    public  $adresse;


    

    /**
     * Get the value of id
     */
    public function getId()
    {
        return $this->id;
    }

    /**
     * Set the value of id
     */
    public function setId($id): self
    {
        $this->id = $id;

        return $this;
    }

    /**
     * Get the value of nom_prenom
     */
    public function getNomPrenom()
    {
        return $this->nom_prenom;
    }

    /**
     * Set the value of nom_prenom
     */
    public function setNomPrenom($nom_prenom): self
    {
        $this->nom_prenom = $nom_prenom;

        return $this;
    }

    /**
     * Get the value of email
     */
    public function getEmail()
    {
        return $this->email;
    }

    /**
     * Set the value of email
     */
    public function setEmail($email): self
    {
        $this->email = $email;

        return $this;
    }

    /**
     * Get the value of mot_de_passe
     */
    public function getMotDePasse()
    {
        return $this->mot_de_passe;
    }

    /**
     * Set the value of mot_de_passe
     */
    public function setMotDePasse($mot_de_passe): self
    {
        $this->mot_de_passe = $mot_de_passe;

        return $this;
    }

    /**
     * Get the value of c_mot_de_passe
     */
    public function getCMotDePasse()
    {
        return $this->c_mot_de_passe;
    }

    /**
     * Set the value of c_mot_de_passe
     */
    public function setCMotDePasse($c_mot_de_passe): self
    {
        $this->c_mot_de_passe = $c_mot_de_passe;

        return $this;
    }

    /**
     * Get the value of photo
     */
    public function getPhoto()
    {
        return $this->photo;
    }

    /**
     * Set the value of photo
     */
    public function setPhoto($photo): self
    {
        $this->photo = $photo;

        return $this;
    }

    /**
     * Get the value of information
     */
    public function getInformation()
    {
        return $this->information;
    }

    /**
     * Set the value of information
     */
    public function setInformation($information): self
    {
        $this->information = $information;

        return $this;
    }

    /**
     * Get the value of telephone
     */
    public function getTelephone()
    {
        return $this->telephone;
    }

    /**
     * Set the value of telephone
     */
    public function setTelephone($telephone): self
    {
        $this->telephone = $telephone;

        return $this;
    }

    /**
     * Get the value of adresse
     */
    public function getAdresse()
    {
        return $this->adresse;
    }

    /**
     * Set the value of adresse
     */
    public function setAdresse($adresse): self
    {
        $this->adresse = $adresse;

        return $this;
    }
}

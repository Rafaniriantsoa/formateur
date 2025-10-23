<?php

class FormateurEntity
{
    function __construct() {}

    public ?int $id;

    public ?string $nom_prenom;

    public ?string $email;

    public ?string $mot_de_passe;

    public ?string $c_mot_de_passe;

    public string $photo;

    public string $information;

    public string $telephone;

    public string $adresse;

    // GETTER & SETTER

    // ID
    public function getId(): ?int
    {
        return $this->id;
    }

    public function setId(?int $id): self
    {
        $this->id = $id;
        return $this;
    }

    // NOM ET PRENOM
    public function getNomPrenom(): ?string
    {
        return $this->nom_prenom;
    }

    public function setNomPrenom(?string $nom_prenom): self
    {
        $this->nom_prenom = $nom_prenom;
        return $this;
    }

    // EMAIL
    public function getEmail(): ?string
    {
        return $this->email;
    }

    public function setEmail(?string $email): self
    {
        $this->email = $email;
        return $this;
    }

    // MOT DE PASSE
    public function getMotDePasse(): ?string
    {
        return $this->mot_de_passe;
    }


    public function setMotDePasse(?string $mot_de_passe): self
    {
        $this->mot_de_passe = $mot_de_passe;
        return $this;
    }


    // CONFIRMATION MOT DE PASSE
    public function getCMotDePasse(): ?string {
        return $this->c_mot_de_passe;
    }

    public function setCMotDePasse(?string $c_mot_de_passe): self {
        $this->c_mot_de_passe = $c_mot_de_passe;
        return $this;
    }

    // PHOTO
    public function getPhoto(): string {
        return $this->photo;
    }

    public function setPhoto(string $photo): self {
        $this->photo = $photo;
        return $this;
    }

    // INFORMATION
    public function getInformation(): string {
        return $this->information;
    }

    // INFORMATION
    public function setInformation(string $information): self {
        $this->information = $information;
        return $this;
    }

    // TELEPHONE
    public function getTelepphone(): string
    {
        return $this->telephone;
    }


    public function setTelepphone(string $telepphone): self
    {
        $this->telephone = $telepphone;

        return $this;
    }

    // ADRESSE
    public function getAdresse(): string
    {
        return $this->adresse;
    }

    public function setAdresse(string $adresse): self
    {
        $this->adresse = $adresse;

        return $this;
    }
}

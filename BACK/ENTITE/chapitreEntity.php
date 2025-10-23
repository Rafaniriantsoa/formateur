<?php

class ChapitreEntity
{
    function __construct() {}

    public int $id;
    public string $titre;
    public string $contenu;
    public string $id_cours;
    public int $id_formateur;

    // ID
    public function getId(): int
    {
        return $this->id;
    }

    public function setId(int $id): self
    {
        $this->id = $id;
        return $this;
    }

    // TITRE
    public function getTitre(): string
    {
        return $this->titre;
    }

    public function setTitre(string $titre): self
    {
        $this->titre = $titre;
        return $this;
    }

    // CONETNU
    public function getContenu(): string
    {
        return $this->contenu;
    }

    public function setContenu(string $contenu): self
    {
        $this->contenu = $contenu;
        return $this;
    }

    // ID_COURS
    public function getIdCours(): string
    {
        return $this->id_cours;
    }

    public function setIdCours(string $id_cours): self
    {
        $this->id_cours = $id_cours;
        return $this;
    }

    // ID FORMATEUR
    public function getIdFormateur(): int
    {
        return $this->id_formateur;
    }

    public function setIdFormateur(int $id_formateur): self
    {
        $this->id_formateur = $id_formateur;
        return $this;
    }
}

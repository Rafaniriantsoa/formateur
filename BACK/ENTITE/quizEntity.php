<?php 

class quizEntity{
    function __construct(){}

    public $id;
    public $titre;
    public $id_cours;
    public $date_creation;

    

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
     * Get the value of id_cours
     */
    public function getIdCours()
    {
        return $this->id_cours;
    }

    /**
     * Set the value of id_cours
     */
    public function setIdCours($id_cours): self
    {
        $this->id_cours = $id_cours;

        return $this;
    }

    /**
     * Get the value of date_creation
     */
    public function getDateCreation()
    {
        return $this->date_creation;
    }

    /**
     * Set the value of date_creation
     */
    public function setDateCreation($date_creation): self
    {
        $this->date_creation = $date_creation;

        return $this;
    }

    /**
     * Get the value of titre
     */
    public function getTitre()
    {
        return $this->titre;
    }

    /**
     * Set the value of titre
     */
    public function setTitre($titre): self
    {
        $this->titre = $titre;

        return $this;
    }
}


?>
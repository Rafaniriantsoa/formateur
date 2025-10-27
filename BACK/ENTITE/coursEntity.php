<?php

class CoursEntity
{
        function __construct() {}

        // public int $id;
        // public string $titre;
        // public string $description;
        // public int $id_formateur ;
        // public string $contenu;

        public $id;
        public $titre;
        public $description;
        public $id_formateur;
        public $contenu;
        public $photo;
        // ID
        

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
         * Get the value of contenu
         */
        public function getContenu()
        {
                return $this->contenu;
        }

        /**
         * Set the value of contenu
         */
        public function setContenu($contenu): self
        {
                $this->contenu = $contenu;

                return $this;
        }

        /**
         * Get the value of id_formateur
         */
        public function getIdFormateur()
        {
                return $this->id_formateur;
        }

        /**
         * Set the value of id_formateur
         */
        public function setIdFormateur($id_formateur): self
        {
                $this->id_formateur = $id_formateur;

                return $this;
        }

        /**
         * Get the value of description
         */
        public function getDescription()
        {
                return $this->description;
        }

        /**
         * Set the value of description
         */
        public function setDescription($description): self
        {
                $this->description = $description;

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
}

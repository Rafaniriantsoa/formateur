<?php

class CoursEntity
{
        function __construct() {}

        public int $id;
        public string $titre;
        public string $description;
        public int $id_formateur ;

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


        //  TITRE
        public function getTitre(): string
        {
                return $this->titre;
        }

        public function setTitre(string $titre): self
        {
                $this->titre = $titre;
                return $this;
        }


        // DESCRIPTION
        public function getDescription(): string
        {
                return $this->description;
        }

        public function setDescription(string $description): self
        {
                $this->description = $description;
                return $this;
        }


        // // ID FORMATEUR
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

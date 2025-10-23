import axios from 'axios'
import React, { useState, useEffect } from 'react'
const Formulaire = () => {

    const [titre, setTitre] = useState('')
    const [description, setDescription] = useState('')
    const [message, setMessage] = useState('')


    const creerCours = async (titre, description) => {
        try {
            // Validation des champs
            if (!titre.trim() || !description.trim()) {
                setMessage('Veuillez remplir tous les champs')
                return
            }

            const formData = new FormData()
            formData.append('titre', titre)
            formData.append('description', description)

            const response = await axios.post(
                'http://localhost/projet_semestre_1/backend/formateurs/api/cours/creerCours.php',
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    },
                    withCredentials: true
                }
            )

            const resultat = response.data.result

            // Gestion du résultat (peut être string, boolean, ou objet)
            if (typeof resultat === 'string') {
                setMessage(resultat)
            } else if (resultat === true || resultat?.success) {
                setMessage('Cours créé avec succès!')
            } else {
                setMessage('Réponse du serveur inattendue')
            }

            // Réinitialiser les champs après création réussie
            if (response.status === 200 || resultat === true || resultat?.success) {
                setTitre('')
                setDescription('')
                // Recharger la liste des cours
                // chargerListeCours()
            }

        } catch (error) {
            console.error('Erreur:', error)
            setMessage('Erreur lors de la création du cours')
        }
    }





    return (
        <>
            <section className=''>
                <div className='p-5'>
                    <div className='p-6'>
                        <input
                            type="text"
                            placeholder='Titre du cours'
                            className='border p-2 w-full rounded'
                            value={titre}
                            onChange={(e) => setTitre(e.target.value)}
                        />
                    </div>
                    <div className='p-6'>
                        <textarea
                            placeholder='Description du cours'
                            className='border p-2 w-full rounded'
                            rows="4"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                    <div className='p-6'>
                        <button
                            className='p-3 bg-green-800 text-white rounded hover:bg-green-700 disabled:bg-gray-400'
                            onClick={() => creerCours(titre, description)}
                            disabled={!titre.trim() || !description.trim()}
                        >
                            Créer le cours
                        </button>
                    </div>
                    {message && (
                        <div className={`p-6 font-medium ${message.includes('Erreur') || message.includes('erreur')
                            ? 'text-red-600'
                            : 'text-green-600'
                            }`}>
                            {message}
                        </div>
                    )}
                </div>
            </section>
        </>
    )
}

export default Formulaire

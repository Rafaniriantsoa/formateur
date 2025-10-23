const handleSubmit = async (e) => {
    e.preventDefault()

    // OPTION 1: Utiliser FormData correctement
    const formData = new FormData(e.target)

    try {
        const response = await axios.post(
            'http://localhost/PLATEFORME/FORMATEURS/BACK/API/PROFIL/modifierProfil.php',
            formData, // ✅ Envoyer FormData directement
            {
                withCredentials: true,
                headers: {
                    'Content-Type': 'multipart/form-data' // ✅ Bon content-type
                }
            }
        );

        console.log('Réponse:', response.data)

    } catch (error) {
        console.error('Erreur envoi:', error)
    }
}


//  NA
const handleSubmitJSON = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)

    // Convertir FormData en objet simple
    const data = {
        nom_prenom: formData.get('nom_prenom'),
        email: formData.get('email')
    }

    try {
        const response = await axios.post(
            'http://localhost/PLATEFORME/FORMATEURS/BACK/API/PROFIL/modifierProfil.php',
            data, // ✅ Objet JSON simple
            {
                withCredentials: true,
                headers: {
                    'Content-Type': 'application/json' // ✅ Bon content-type
                }
            }
        );

        console.log('Réponse:', response.data)

    } catch (error) {
        console.error('Erreur envoi:', error)
    }
}




import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Parametre = () => {
    const [profil, setProfil] = useState({})

    useEffect(() => {
        const recuperer = async () => {
            try {
                const reponse = await axios.get(
                    'http://localhost/PLATEFORME/FORMATEURS/BACK/API/PROFIL/recupererProfil.php',
                    {
                        withCredentials: true
                    }
                )

                if (reponse.data && reponse.data.status === 200) {
                    setProfil(reponse.data.result)
                } else {
                    console.log('erreur de récupération')
                }
            } catch (error) {
                console.error('Erreur:', error)
            }
        }

        recuperer()
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        try {
            const response = await axios.post(
                'http://localhost/PLATEFORME/FORMATEURS/BACK/API/PROFIL/modifierProfil.php',
                formData, 
                {
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            console.log('Réponse:', response.data)

        } catch (error) {
            console.error('Erreur envoi:', error)
        }
    }

    // OU OPTION 2: Utiliser un objet JSON (plus simple)


    return (
        <div className='mt-20'>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="nom_prenom">Nom et prénom</label>
                <input
                    type="text"
                    id='nom_prenom'
                    name='nom_prenom'
                    defaultValue={profil.nom_prenom || ''}
                    className='border'
                /> <br /> <br />

                <label htmlFor="email">Email</label>
                <input
                    type="email" // ✅ mieux que "text"
                    id='email'
                    name='email'
                    defaultValue={profil.email || ''}
                    className='border'
                /> <br /> <br />

                <button className='border' type='submit'>
                    Envoyer
                </button>
            </form>
        </div>
    )
};

export default Parametre;
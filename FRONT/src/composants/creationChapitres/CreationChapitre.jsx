import axios from 'axios'
import React, { useState, useEffect } from 'react'

const CreationChapitre = () => {
    const [dataList, setDataList] = useState([])

    // Fonction pour charger la liste des cours
    // RECUPERATION NY COURS REHETRA 
    const chargerListeCours = async () => {
        try {
            const response = await axios.get(
                'http://localhost/projet_semestre_1/backend/formateurs/api/cours/avantCreerChapitre.php',
                { withCredentials: true }
            )
            setDataList(response.data.result || [])
        } catch (error) {
            console.error('Erreur lors du chargement des cours:', error)
            setDataList([])
        }
    }

    // MISE A JOUR NY LISTE DE COURS ISAKY NY 100 MS
    useEffect(() => {
        chargerListeCours() // Chargement initial

        const interval = setInterval(() => {
            chargerListeCours() // isaky ny 100 ms
        }, 100)

        return () => clearInterval(interval)
    }, [])





    return (
        <>
            <section className=''>
                <h2 className='text-lg font-bold mb-4'>Liste des cours</h2>
                {Array.isArray(dataList) && dataList.length > 0 ? (
                    dataList.map((cours, index) => (
                        <div key={index} className='border m-2 bg-white shadow-sm p-3 rounded'>
                            <p className='font-bold text-blue-800'>{cours.id}</p>
                            <p className='font-bold text-blue-800'>{cours.titre}</p>
                            <p className='text-gray-600 mt-1'>{cours.description}</p>
                            {/* <div>
                                <button onClick={()=> console.log(cours.id)} className='p-2 bg-blue-950 text-white'>Créer chapitre</button>
                            </div> */}
                        </div>

                    ))
                ) : (
                    <p className='text-gray-500 text-center p-4'>Aucun cours disponible</p>
                )}
            </section>
        </>
    )
}

export default CreationChapitre

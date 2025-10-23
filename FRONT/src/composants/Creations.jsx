import React, { useState, useEffect, useRef } from 'react';
import { Edit, Trash2, Plus } from 'lucide-react';
import axios from 'axios';

import SupprimerCours from '../boiteDialogue/SupprimerCous';

const Creations = () => {
    // États pour les cours
    const [cours, setCours] = useState({})
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [messageModification, setMessageModification] = useState('')

    const [imagePreview, setImagePreview] = useState('')
    const fileInputRef = useRef(null)

    const [isEditing, setIsEditing] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const [coursEntity, setCoursEntity] = useState({})

    const [coursChoisit, setCoursChoisit] = useState({
        id: null,
        titre: null,
        description: null
    })


    // etats pour les chapitres
    const [chapitres, setIsChapitre] = useState(false)




    // Récupération des cours existants
    useEffect(() => {
        const recupererCours = async () => {
            try {
                const reponse = await axios.get(
                    'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COURS/listerCours.php',
                    {
                        withCredentials: true
                    }
                )

                if (reponse.data && reponse.data.status === 200) {
                    setCours(reponse.data.result)

                } else {
                    console.log('erreur de récupération des cours')
                }
            } catch (error) {
                console.error('Erreur:', error)
            }
        }

        recupererCours()

    }, [])

    // console.log(cours)
    const triggerFileInput = () => {
        fileInputRef.current?.click()
    }

    const actualiserListeCours = async () => {
        const reponseCours = await axios.get(
            'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COURS/listerCours.php',
            { withCredentials: true }
        )

        if (reponseCours.data && reponseCours.data.status === 200) {
            setCours(reponseCours.data.result)
        }
    }

    // Création d'un nouveau cours
    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        const formData = new FormData(e.target)

        try {
            const response = await axios.post(
                'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COURS/creerCours.php',
                formData,
                {
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            )

            if (response.data && response.data.status === 200) {
                document.getElementById('titre').value = ''
                document.getElementById('description').value = ''
            } else {

                setMessage(response.data.result)
            }

            if (response.data) {
                actualiserListeCours()
            }

        } catch (error) {
            console.error('Erreur envoi:', error)
            setMessage('Erreur lors de la création du cours')
        } finally {
            setLoading(false)
        }
    }

    const suppresionCours = async () => {

        try {
            const response = await axios.delete(
                `http://localhost/PLATEFORME/FORMATEURS/BACK/API/COURS/supprimerCours.php?id=${coursChoisit.id}`,
                {
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.data) {
                actualiserListeCours();
            }

        } catch (error) {
            console.error('Erreur lors de la suppression:', error);
        }
    }

    const handleSubmitEdit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessageModification('')

        const formData = new FormData(e.target)

        try {
            const response = await axios.post(
                'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COURS/modifierCours.php',
                formData,
                {
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            )

            if (response.data && response.data.status === 200) {
                actualiserListeCours()
                setIsEditing(false)
            } else {
                setMessageModification(response.data.result)
            }

        } catch (error) {
            console.error('Erreur envoi:', error)
            setMessage('Erreur lors de la création du cours')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            {/* POUR LE COURS */}
            {
                !chapitres && (
                    <div className='border min-w-full'>
                        {/* Modal de modification */}
                        {isEditing && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                                <div className="bg-white rounded-lg w-full max-w-md p-6">
                                    <h3 className="text-lg font-semibold mb-4">Modifier le cours</h3>
                                    Formulaire de modification
                                    {/* Formulaire de modification */}
                                    <form onSubmit={handleSubmitEdit} className="space-y-4">
                                        {/* Champ Titre */}
                                        <div>
                                            <input
                                                type="number"
                                                id="id"
                                                name="id"
                                                defaultValue={coursChoisit.id}
                                                className='hidden'
                                            />
                                            <label htmlFor="titre" className="block text-sm font-medium text-gray-700 mb-1">
                                                Titre du cours *
                                            </label>
                                            <input
                                                type="text"
                                                id="titre"
                                                name="titre"
                                                defaultValue={coursChoisit.titre}
                                                placeholder="Entrez le titre du cours"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            />
                                        </div>
                                        {/* Champ Description */}
                                        <div>
                                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                                Description *
                                            </label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                defaultValue={coursChoisit.description}
                                                placeholder="Décrivez le contenu du cours..."
                                                rows="4"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-vertical"
                                            />
                                        </div>
                                        {
                                            messageModification && (
                                                <div className='p-4 rounded-xl border-l-4 bg-red-50 text-red-800 border-red-500'>
                                                    {messageModification}
                                                </div>
                                            )
                                        }
                                        {/* Boutons d'action */}
                                        <div className="flex justify-end gap-3 mt-6">
                                            <button
                                                onClick={() => setIsEditing(false)}
                                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md">
                                                Annuler
                                            </button>
                                            <button
                                                // onClick={() => setIsEditing(false)}
                                                type='submit'
                                                className="px-4 py-2 bg-blue-600 text-white rounded-md">
                                                Sauvegarder
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )
                        }
                        {/* Modal de suppression */}
                        {
                            isDeleting && (
                                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                                    <div className="bg-white rounded-lg w-full max-w-md p-6">
                                        <h3 className="text-lg font-semibold mb-4">Confirmer la suppression  </h3>
                                        <p className="text-gray-600 mb-6">Êtes-vous sûr de vouloir supprimer ce cours ?</p>
                                        <div className="flex justify-end gap-3">
                                            <button
                                                onClick={
                                                    () => {
                                                        setIsDeleting(false)
                                                        setCoursChoisit({
                                                            id: null,
                                                            titre: null,
                                                            description: null
                                                        })
                                                    }
                                                }
                                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md">
                                                Annuler
                                            </button>
                                            <button
                                                onClick={() => {
                                                    suppresionCours()
                                                    setIsDeleting(false)
                                                }
                                                }
                                                className="px-4 py-2 bg-red-600 text-white rounded-md">
                                                Supprimer
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )
                        }
                        <div className="max-w-7xl mx-auto">
                            {/* En-tête */}
                            <div className="text-center mb-12">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <h1 className="text-4xl font-bold text-gray-900 mb-3">
                                    Gestion des Cours
                                </h1>
                                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                    Créez et gérez vos cours en toute simplicité
                                </p>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Formulaire de création de cours */}
                                <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
                                    <div className="p-8">
                                        <div className="flex items-center space-x-3 mb-6">
                                            <div className="w-2 h-8 bg-green-500 rounded-full"></div>
                                            <h2 className="text-2xl font-bold text-gray-900">
                                                Créer un Nouveau Cours
                                            </h2>
                                        </div>
                                        {/* FORMULAIRE DE CREATION DE COURS */}
                                        <form onSubmit={handleSubmit} className="space-y-6">
                                            {/* Image du cours */}
                                            <div className="space-y-4">
                                                <label className="block text-sm font-semibold text-gray-700">
                                                    Image du cours
                                                </label>
                                                <div className="relative mx-auto w-32 h-32 mb-4">
                                                    <div className="w-full h-full rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center overflow-hidden">
                                                        {imagePreview ? (
                                                            <img
                                                                src={imagePreview}
                                                                alt="Aperçu cours"
                                                                className="w-full h-full object-cover"
                                                            />
                                                        ) : (
                                                            <div className="text-center">
                                                                <svg className="w-8 h-8 text-gray-400 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                                </svg>
                                                                <span className="text-gray-500 text-xs">Image</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                <input
                                                    type="file"
                                                    ref={fileInputRef}
                                                    // onChange={handleImageChange}
                                                    name="image"
                                                    accept="image/*"
                                                    className="hidden"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={triggerFileInput}
                                                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                                    </svg>
                                                    <span>Choisir une image</span>
                                                </button>
                                            </div>
                                            {/* Titre */}
                                            <div className="space-y-2">
                                                <label htmlFor="titre" className="block text-sm font-semibold text-gray-700">
                                                    Titre du cours *
                                                </label>
                                                <input
                                                    type="text"
                                                    id="titre"
                                                    name="titre"
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                                                    placeholder="Ex: Introduction à React"
                                                />
                                            </div>
                                            {/* Description */}
                                            <div className="space-y-2">
                                                <label htmlFor="description" className="block text-sm font-semibold text-gray-700">
                                                    Description *
                                                </label>
                                                <textarea
                                                    id="description"
                                                    name="description"
                                                    rows={4}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-gray-50 resize-none"
                                                    placeholder="Décrivez le contenu de votre cours..."
                                                />
                                            </div>
                                            {/* Message de statut */}
                                            {message && (
                                                <div className={`p-4 rounded-xl border-l-4 ${message.includes('succès')
                                                    ? 'bg-green-50 text-green-800 border-green-500'
                                                    : 'bg-red-50 text-red-800 border-red-500'
                                                    }`}>
                                                    <div className="flex items-center">
                                                        {message.includes('succès') ? (
                                                            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                            </svg>
                                                        ) : (
                                                            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                            </svg>
                                                        )}
                                                        {message}
                                                    </div>
                                                </div>
                                            )}
                                            {/* Bouton de soumission */}
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 flex items-center justify-center space-x-2 shadow-lg"
                                            >
                                                {loading ? (
                                                    <>
                                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                        <span>Création en cours...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                        </svg>
                                                        <span>Créer le cours</span>
                                                    </>
                                                )}
                                            </button>
                                        </form>
                                    </div>
                                </div>
                                {/* Liste des cours existants */}
                                <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
                                    <div className="p-8">
                                        <div className="flex items-center justify-between mb-6 ">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
                                                <h2 className="sm:text-2xl font-bold text-gray-900">
                                                    Mes Cours
                                                </h2>
                                            </div>
                                            <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                                                {Array.isArray(cours) ? cours.length : 0} cours
                                            </span>
                                        </div>
                                        <div className="space-y-4 max-h-[600px] overflow-y-auto">
                                            {!Array.isArray(cours) ? (
                                                <div className="text-center py-12">
                                                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                                    </svg>
                                                    <p className="text-gray-500 text-lg">Aucun cours créé pour le moment</p>
                                                    <p className="text-gray-400 text-sm mt-2">Commencez par créer votre premier cours !</p>
                                                </div>
                                            ) : (
                                                cours.map((cour) => (
                                                    <div key={cour.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200">
                                                        <div className="flex flex-col sm:flex-row justify-start items-start gap-4">
                                                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                                                {cour.image ? (
                                                                    <img
                                                                        src={cour.image}
                                                                        alt={cour.titre}
                                                                        className="w-full h-full object-cover rounded-lg"
                                                                    />
                                                                ) : (
                                                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                                                    </svg>
                                                                )}
                                                            </div>
                                                            <div className="flex-1 min-w-0 ">
                                                                <h3 className="text-lg text-left font-semibold text-gray-900">
                                                                    {cour.titre}
                                                                </h3>
                                                                <p className="text-gray-600 text-left text-sm mt-1 line-clamp-2">
                                                                    {cour.description}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="flex w-full justify-end p-2 gap-4">
                                                            <button
                                                                onClick={
                                                                    () => {
                                                                        setIsEditing(true)
                                                                        setCoursChoisit({
                                                                            id: cour.id,
                                                                            titre: cour.titre,
                                                                            description: cour.description
                                                                        })
                                                                    }
                                                                }
                                                                className='flex items-center justify-center text-sm text-blue-400 hover:text-blue-600'>
                                                                <Edit className="" />
                                                                <span className='hidden sm:inline-block pl-1'>Modifier</span>
                                                            </button>
                                                            <button
                                                                onClick={
                                                                    () => {
                                                                        setIsDeleting(true)
                                                                        setCoursChoisit({
                                                                            id: cour.id,
                                                                            titre: cour.titre,
                                                                            description: cour.description
                                                                        })
                                                                    }
                                                                }
                                                                className='flex items-center justify-center text-sm text-red-400 hover:text-red-600 '>
                                                                <Trash2 className="" />
                                                                <span className='hidden sm:inline-block pl-1'>Supprimer</span>
                                                            </button>

                                                            <button
                                                                onClick={
                                                                    () => {
                                                                        setIsChapitre(true)
                                                                        setCoursChoisit({
                                                                            id: cour.id,
                                                                            titre: cour.titre,
                                                                            description: cour.description
                                                                        })
                                                                    }
                                                                }
                                                                className='flex items-center justify-center text-sm bg-blue-400 hover:bg-blue-600 p-4 text-white'>
                                                                <Plus className="" />
                                                                <span className='hidden sm:inline-block pl-1'>CREER CHAPITRE</span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div >
                )
            }

            {/* POUR LE CHAPITRE */}

            {
                chapitres && (

                    <div className='border min-w-full'>
                        {/* Modal de modification */}
                        {isEditing && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                                <div className="bg-white rounded-lg w-full max-w-md p-6">
                                    <h3 className="text-lg font-semibold mb-4">Modifier le cours</h3>
                                    Formulaire de modification
                                    {/* Formulaire de modification */}
                                    <form onSubmit={handleSubmitEdit} className="space-y-4">
                                        {/* Champ Titre */}
                                        <div>
                                            <input
                                                type="number"
                                                id="id"
                                                name="id"
                                                defaultValue={coursChoisit.id}
                                                className='hidden'
                                            />
                                            <label htmlFor="titre" className="block text-sm font-medium text-gray-700 mb-1">
                                                Titre du cours *
                                            </label>
                                            <input
                                                type="text"
                                                id="titre"
                                                name="titre"
                                                defaultValue={coursChoisit.titre}
                                                placeholder="Entrez le titre du cours"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                            />
                                        </div>
                                        {/* Champ Description */}
                                        <div>
                                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                                Description *
                                            </label>
                                            <textarea
                                                id="description"
                                                name="description"
                                                defaultValue={coursChoisit.description}
                                                placeholder="Décrivez le contenu du cours..."
                                                rows="4"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-vertical"
                                            />
                                        </div>
                                        {
                                            messageModification && (
                                                <div className='p-4 rounded-xl border-l-4 bg-red-50 text-red-800 border-red-500'>
                                                    {messageModification}
                                                </div>
                                            )
                                        }
                                        {/* Boutons d'action */}
                                        <div className="flex justify-end gap-3 mt-6">
                                            <button
                                                onClick={() => setIsEditing(false)}
                                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md">
                                                Annuler
                                            </button>
                                            <button
                                                // onClick={() => setIsEditing(false)}
                                                type='submit'
                                                className="px-4 py-2 bg-blue-600 text-white rounded-md">
                                                Sauvegarder
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )
                        }
                        {/* Modal de suppression */}
                        {
                            isDeleting && (
                                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                                    <div className="bg-white rounded-lg w-full max-w-md p-6">
                                        <h3 className="text-lg font-semibold mb-4">Confirmer la suppression  </h3>
                                        <p className="text-gray-600 mb-6">Êtes-vous sûr de vouloir supprimer ce cours ?</p>
                                        <div className="flex justify-end gap-3">
                                            <button
                                                onClick={
                                                    () => {
                                                        setIsDeleting(false)
                                                        setCoursChoisit({
                                                            id: null,
                                                            titre: null,
                                                            description: null
                                                        })
                                                    }
                                                }
                                                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md">
                                                Annuler
                                            </button>
                                            <button
                                                onClick={() => {
                                                    suppresionCours()
                                                    setIsDeleting(false)
                                                }
                                                }
                                                className="px-4 py-2 bg-red-600 text-white rounded-md">
                                                Supprimer
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )
                        }
                        <div className="max-w-7xl mx-auto">
                            {/* En-tête */}
                            <button
                                onClick={
                                    () => {
                                        setIsChapitre(false)
                                    }
                                }
                                className='flex items-center justify-center text-sm text-red-400 hover:text-red-600 '>
                                {/* <Trash2 className="" /> */}
                                <span className='hidden sm:inline-block pl-1'>Retour à la création du cours</span>
                            </button>
                            <div className="text-center mb-12">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4">
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <h1 className="text-4xl font-bold text-gray-900 mb-3">
                                    {
                                        coursChoisit.titre
                                    }
                                </h1>

                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Formulaire de création de chapitre */}
                                <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
                                    <div className="p-8">
                                        <div className="flex items-center space-x-3 mb-6">
                                            <div className="w-2 h-8 bg-green-500 rounded-full"></div>
                                            <h2 className="text-2xl font-bold text-gray-900">
                                                Créer un Nouveau Chapitre
                                            </h2>
                                        </div>
                                        {/* Message de statut */}
                                        {message && (
                                            <div className={`p-4 mb-4    rounded-xl border-l-4 ${message.includes('succès')
                                                ? 'bg-green-50 text-green-800 border-green-500'
                                                : 'bg-red-50 text-red-800 border-red-500'
                                                }`}>
                                                <div className="flex items-center">
                                                    {message.includes('succès') ? (
                                                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                        </svg>
                                                    ) : (
                                                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                        </svg>
                                                    )}
                                                    {message}
                                                </div>
                                            </div>
                                        )}
                                        {/* FORMULAIRE DE CREATION DE COURS */}
                                        <form onSubmit={handleSubmit} className="space-y-6">
                                            {/* Image du cours */}

                                            {/* Titre */}
                                            <div className="relative border">

                                                <button
                                                    className="absolute top-1 right-1  bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold  p-3 rounded-xl transition-all duration-200 disabled:scale-100 flex items-center justify-center space-x-2 shadow-lg"
                                                >
                                                    <Plus />
                                                </button>
                                                <input
                                                    type="text"
                                                    id="titre"
                                                    name="titre"
                                                    className="w-full pl-4 pr-14 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                                                    placeholder="Titre du chapitre ...."
                                                />

                                            </div>

                                            <div className='border mt-5 '>
                                                <div className='text-xs text-left'>Aperçu : </div>
                                                <div className='h-60 mt-2 border'>

                                                </div>
                                            </div>


                                            {/* Bouton de soumission */}
                                            <button
                                                type="submit"
                                                className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 flex items-center justify-center space-x-2 shadow-lg"
                                            >

                                                <Plus />
                                                <span>Ajouter dans le cours</span>

                                            </button>
                                        </form>
                                    </div>
                                </div>
                                {/* Liste des cours existants */}
                                <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
                                    <div className="p-8">
                                        <div className="flex items-center justify-between mb-6 ">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
                                                <h2 className="sm:text-2xl font-bold text-gray-900">
                                                    Mes Cours
                                                </h2>
                                            </div>
                                            <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                                                {Array.isArray(cours) ? cours.length : 0} cours
                                            </span>
                                        </div>
                                        <div className="space-y-4 max-h-[600px] overflow-y-auto">
                                            {!Array.isArray(cours) ? (
                                                <div className="text-center py-12">
                                                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                                    </svg>
                                                    <p className="text-gray-500 text-lg">Aucun cours créé pour le moment</p>
                                                    <p className="text-gray-400 text-sm mt-2">Commencez par créer votre premier cours !</p>
                                                </div>
                                            ) : (
                                                cours.map((cour) => (
                                                    <div key={cour.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200">
                                                        <div className="flex flex-col sm:flex-row justify-start items-start gap-4">
                                                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                                                {cour.image ? (
                                                                    <img
                                                                        src={cour.image}
                                                                        alt={cour.titre}
                                                                        className="w-full h-full object-cover rounded-lg"
                                                                    />
                                                                ) : (
                                                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                                                    </svg>
                                                                )}
                                                            </div>
                                                            <div className="flex-1 min-w-0 ">
                                                                <h3 className="text-lg text-left font-semibold text-gray-900">
                                                                    {cour.titre}
                                                                </h3>
                                                                <p className="text-gray-600 text-left text-sm mt-1 line-clamp-2">
                                                                    {cour.description}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="flex w-full justify-end p-2 gap-4">
                                                            <button
                                                                onClick={
                                                                    () => {
                                                                        setIsEditing(true)
                                                                        setCoursChoisit({
                                                                            id: cour.id,
                                                                            titre: cour.titre,
                                                                            description: cour.description
                                                                        })
                                                                    }
                                                                }
                                                                className='flex items-center justify-center text-sm text-blue-400 hover:text-blue-600'>
                                                                <Edit className="" />
                                                                <span className='hidden sm:inline-block pl-1'>Modifier</span>
                                                            </button>
                                                            <button
                                                                onClick={
                                                                    () => {
                                                                        setIsDeleting(true)
                                                                        setCoursChoisit({
                                                                            id: cour.id,
                                                                            titre: cour.titre,
                                                                            description: cour.description
                                                                        })
                                                                    }
                                                                }
                                                                className='flex items-center justify-center text-sm text-red-400 hover:text-red-600 '>
                                                                <Trash2 className="" />
                                                                <span className='hidden sm:inline-block pl-1'>Supprimer</span>
                                                            </button>

                                                            <button
                                                                onClick={
                                                                    () => {
                                                                        setIsChapitre(true)
                                                                        setCoursChoisit({
                                                                            id: cour.id,
                                                                            titre: cour.titre,
                                                                            description: cour.description
                                                                        })
                                                                    }
                                                                }
                                                                className='flex items-center justify-center text-sm bg-blue-400 hover:bg-blue-600 p-4 text-white'>
                                                                <Plus className="" />
                                                                <span className='hidden sm:inline-block pl-1'>CREER CHAPITRE</span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div >
                )
            }
        </div >
    )
}

export default Creations
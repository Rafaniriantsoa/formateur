import React, { useState, useEffect, useRef } from 'react';
import { Edit, Trash2, Plus, BookOpen, Upload, FileText, Image, X } from 'lucide-react';
import axios from 'axios';

import Quiz from './Quiz';

const Creations = ({ }) => {
    // États pour les cours
    const [cours, setCours] = useState([])
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [messageModification, setMessageModification] = useState('')

    // États pour les aperçus
    const [imagePreview, setImagePreview] = useState(null)
    const [pdfPreview, setPdfPreview] = useState(null)
    const [modificationImagePreview, setModificationImagePreview] = useState(null)
    const [modificationPdfPreview, setModificationPdfPreview] = useState(null)

    // const fileInputRef = useRef(null)
    const photoInputRef = useRef(null)
    const pdfInputRef = useRef(null)

    const [isEditing, setIsEditing] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    // pour le quiz

    const [showQuiz, setShowQuiz] = useState(false);
    const [quizCours, setQuizCours] = useState(null);
    // const []

    const [coursChoisit, setCoursChoisit] = useState({
        id: null,
        titre: null,
        description: null,
        contenu: null,
        photo: ''
    })

    // Gestion des messages temporaires
    useEffect(() => {
        let timer;
        if (message) {
            timer = setTimeout(() => {
                setMessage('');
            }, 3000); // 3 secondes
        }
        return () => clearTimeout(timer);
    }, [message]);

    useEffect(() => {
        let timer;
        if (messageModification) {
            timer = setTimeout(() => {
                setMessageModification('');
            }, 3000);
        }
        return () => clearTimeout(timer);
    }, [messageModification]);

    // Récupération des cours existants
    useEffect(() => {
        const recupererCours = async () => {
            try {
                const reponse = await axios.get(
                    'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COURS/listerCours.php',
                    { withCredentials: true }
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

    const actualiserListeCours = async () => {
        const reponseCours = await axios.get(
            'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COURS/listerCours.php',
            { withCredentials: true }
        )
        if (reponseCours.data && reponseCours.data.status === 200) {
            setCours(reponseCours.data.result)
        }
    }

    // Gestion des aperçus pour la création
    const handleImageChange = (e, type = 'creation') => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = (e) => {
                if (type === 'creation') {
                    setImagePreview(e.target.result)
                } else {
                    setModificationImagePreview(e.target.result)
                }
            }
            reader.readAsDataURL(file)
        }
    }

    const handlePdfChange = (e, type = 'creation') => {
        const file = e.target.files[0]
        if (file) {
            if (type === 'creation') {
                setPdfPreview(file.name)
            } else {
                setModificationPdfPreview(file.name)
            }
        }
    }

    const clearImagePreview = (type = 'creation') => {
        if (type === 'creation') {
            setImagePreview(null)
            if (photoInputRef.current) photoInputRef.current.value = ''
        } else {
            setModificationImagePreview(null)
        }
    }

    const clearPdfPreview = (type = 'creation') => {
        if (type === 'creation') {
            setPdfPreview(null)
            if (pdfInputRef.current) pdfInputRef.current.value = ''
        } else {
            setModificationPdfPreview(null)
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
                    headers: { 'Content-Type': 'multipart/form-data' }
                }
            )

            if (response.data && response.data.status === 200) {
                setMessage('Cours créé avec succès !')
                e.target.reset()
                setImagePreview(null)
                setPdfPreview(null)
                actualiserListeCours()
            } else {
                setMessage(response.data.result)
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
                { withCredentials: true, headers: { 'Content-Type': 'application/json' } }
            )
            if (response.data) {
                actualiserListeCours()
            }
        } catch (error) {
            console.error('Erreur lors de la suppression:', error)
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
                    headers: { 'Content-Type': 'multipart/form-data' }
                }
            )

            if (response.data && response.data.status === 200) {
                setIsEditing(false)
                setModificationImagePreview(null)
                setModificationPdfPreview(null)
                actualiserListeCours()
            } else {
                setMessageModification(response.data.result)
            }
        } catch (error) {
            console.error('Erreur envoi:', error)
            setMessageModification('Erreur lors de la modification du cours')
        } finally {
            setLoading(false)
        }
    }

    const resetModificationModal = () => {
        setIsEditing(false)
        setModificationImagePreview(null)
        setModificationPdfPreview(null)
        setMessageModification('')
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-20 px-4 sm:px-6 lg:px-8">
            {/* Modal de modification */}
            {isEditing && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl w-full max-w-2xl max-h-[85vh] overflow-y-auto">
                        <div className="p-4 border-b border-gray-200">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-gray-900">Modifier le cours</h3>
                                <button
                                    onClick={resetModificationModal}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        <form onSubmit={handleSubmitEdit} className="p-4 space-y-4">
                            {/* Champs cachés */}
                            <input type="hidden" name="id" defaultValue={coursChoisit.id} />
                            <input type="hidden" name="anciennePhoto" defaultValue={coursChoisit.photo} />
                            <input type="hidden" name="ancienContenu" defaultValue={coursChoisit.contenu} />

                            {/* Photo actuelle et nouvelle */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Photo actuelle
                                    </label>
                                    <div className="border border-dashed border-gray-300 rounded-lg p-3 text-center bg-gray-50">
                                        {coursChoisit.photo ? (
                                            <div className="relative">
                                                <img
                                                    src={`http://localhost/PLATEFORME/FORMATEURS/BACK/FICHIER/IMAGES/${coursChoisit.photo}`}
                                                    alt={coursChoisit.titre}
                                                    className="w-24 h-24 object-cover rounded-md mx-auto"
                                                />
                                                <div className="mt-1 text-xs text-gray-600 truncate">
                                                    {coursChoisit.photo}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="py-4">
                                                <Image className="w-8 h-8 text-gray-400 mx-auto mb-1" />
                                                <p className="text-gray-500 text-xs">Aucune photo</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Nouvelle photo
                                    </label>
                                    <div className="border border-dashed border-gray-300 rounded-lg p-3 text-center bg-gray-50 hover:border-blue-400 transition-colors cursor-pointer"
                                        onClick={() => document.getElementById('modificationPhoto').click()}>
                                        <input
                                            type="file"
                                            id="modificationPhoto"
                                            name="photo"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => handleImageChange(e, 'modification')}
                                        />

                                        {modificationImagePreview ? (
                                            <div className="relative">
                                                <img
                                                    src={modificationImagePreview}
                                                    alt="Aperçu nouvelle photo"
                                                    className="w-24 h-24 object-cover rounded-md mx-auto"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        clearImagePreview('modification')
                                                    }}
                                                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="py-4">
                                                <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                                                <p className="text-gray-600 text-xs font-medium mb-1">Changer la photo</p>
                                                <p className="text-gray-500 text-xs">PNG, JPG, GIF jusqu'à 5MB</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* PDF actuel et nouveau */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        PDF actuel
                                    </label>
                                    <div className="border border-dashed border-gray-300 rounded-lg p-3 text-center bg-gray-50">
                                        {coursChoisit.contenu ? (
                                            <div className="py-2">
                                                <FileText className="w-8 h-8 text-red-500 mx-auto mb-1" />
                                                <p className="text-gray-600 text-xs font-medium truncate">
                                                    {coursChoisit.contenu}
                                                </p>
                                                <a
                                                    href={`http://localhost/PLATEFORME/FORMATEURS/BACK/FICHIER/PDF/${coursChoisit.contenu}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-500 hover:text-blue-700 text-xs mt-1 inline-block"
                                                >
                                                    Voir le PDF
                                                </a>
                                            </div>
                                        ) : (
                                            <div className="py-4">
                                                <FileText className="w-8 h-8 text-gray-400 mx-auto mb-1" />
                                                <p className="text-gray-500 text-xs">Aucun PDF</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Nouveau PDF
                                    </label>
                                    <div className="border border-dashed border-gray-300 rounded-lg p-3 text-center bg-gray-50 hover:border-blue-400 transition-colors cursor-pointer"
                                        onClick={() => document.getElementById('modificationContenu').click()}>
                                        <input
                                            type="file"
                                            id="modificationContenu"
                                            name="contenu"
                                            accept=".pdf"
                                            className="hidden"
                                            onChange={(e) => handlePdfChange(e, 'modification')}
                                        />

                                        {modificationPdfPreview ? (
                                            <div className="relative py-2">
                                                <FileText className="w-8 h-8 text-blue-500 mx-auto mb-1" />
                                                <p className="text-gray-600 text-xs font-medium truncate">
                                                    {modificationPdfPreview}
                                                </p>
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        clearPdfPreview('modification')
                                                    }}
                                                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="py-4">
                                                <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                                                <p className="text-gray-600 text-xs font-medium mb-1">Changer le PDF</p>
                                                <p className="text-gray-500 text-xs">PDF jusqu'à 10MB</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Titre et Description */}
                            <div className="space-y-3">
                                <div>
                                    <label htmlFor="titre" className="block text-sm font-semibold text-gray-700 mb-1">
                                        Titre du cours *
                                    </label>
                                    <input
                                        type="text"
                                        id="titre"
                                        name="titre"
                                        defaultValue={coursChoisit.titre}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-sm"
                                        placeholder="Ex: Introduction à React"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        defaultValue={coursChoisit.description}
                                        rows="3"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-sm resize-none"
                                        placeholder="Décrivez le contenu de votre cours..."
                                    />
                                </div>
                            </div>

                            {/* Message d'erreur avec timer */}
                            {messageModification && (
                                <div className='p-3 rounded-lg bg-red-50 text-red-800 border border-red-200 relative'>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <X className="w-4 h-4 mr-2" />
                                            <span className="text-sm">{messageModification}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Boutons */}
                            <div className="flex justify-end gap-2 pt-3">
                                <button
                                    type="button"
                                    onClick={resetModificationModal}
                                    className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium text-sm"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 transition-all duration-200 font-medium text-sm shadow-md hover:shadow-lg disabled:shadow-none"
                                >
                                    {loading ? (
                                        <div className="flex items-center space-x-2">
                                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            <span className="text-xs">Modification...</span>
                                        </div>
                                    ) : (
                                        'Sauvegarder'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal de suppression */}
            {isDeleting && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl w-full max-w-sm p-4">
                        <div className="text-center">
                            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <Trash2 className="w-6 h-6 text-red-600" />
                            </div>
                            <h3 className="text-base font-bold text-gray-900 mb-2">Confirmer la suppression</h3>
                            <p className="text-gray-600 text-sm mb-4">
                                Êtes-vous sûr de vouloir supprimer "<span className="font-semibold">{coursChoisit.titre}</span>" ?
                            </p>
                        </div>
                        <div className="flex justify-center gap-2">
                            <button
                                onClick={() => setIsDeleting(false)}
                                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200 font-medium text-sm"
                            >
                                Annuler
                            </button>
                            <button
                                onClick={() => {
                                    suppresionCours()
                                    setIsDeleting(false)
                                }}
                                className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 font-medium text-sm shadow-md hover:shadow-lg"
                            >
                                Supprimer
                            </button>
                        </div>
                    </div>
                </div>
            )}



            {showQuiz && <Quiz onClose={() => setShowQuiz(false)} titreCours={coursChoisit.titre} idCours={coursChoisit.id} />}



            {/* INTERFACE GRAPHIQUE */}
            <div className="max-w-6xl mx-auto">
                {/* En-tête */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-4 shadow-md">
                        <BookOpen className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Gestion des Cours
                    </h1>
                    <p className="text-gray-600 max-w-xl mx-auto text-sm leading-relaxed">
                        Créez, modifiez et gérez vos cours interactifs en toute simplicité
                    </p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    {/* Formulaire de création */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4">
                            <div className="flex items-center space-x-2">
                                <div className="w-2 h-6 bg-white rounded-full"></div>
                                <h2 className="text-lg font-bold text-white">
                                    Créer un Nouveau Cours
                                </h2>
                            </div>
                        </div>

                        <div className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {/* Photo avec aperçu */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        Image du cours
                                    </label>
                                    <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center bg-gray-50 hover:border-blue-400 transition-colors cursor-pointer"
                                        onClick={() => document.getElementById('photo').click()}>
                                        <input
                                            type="file"
                                            id="photo"
                                            name="photo"
                                            accept="image/*"
                                            className="hidden"
                                            ref={photoInputRef}
                                            onChange={handleImageChange}
                                        />

                                        {imagePreview ? (
                                            <div className="relative">
                                                <img
                                                    src={imagePreview}
                                                    alt="Aperçu cours"
                                                    className="w-24 h-24 object-cover rounded-md mx-auto shadow-sm"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        clearImagePreview()
                                                    }}
                                                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors shadow-sm"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="py-6">
                                                <Image className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                                <p className="text-gray-600 text-sm font-medium mb-1">Ajouter une image</p>
                                                <p className="text-gray-500 text-xs">Cliquez pour sélectionner</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* PDF avec aperçu */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        Contenu PDF *
                                    </label>
                                    <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center bg-gray-50 hover:border-blue-400 transition-colors cursor-pointer"
                                        onClick={() => document.getElementById('contenu').click()}>
                                        <input
                                            type="file"
                                            id="contenu"
                                            name="contenu"
                                            accept=".pdf"
                                            className="hidden"
                                            ref={pdfInputRef}
                                            onChange={handlePdfChange}
                                        />

                                        {pdfPreview ? (
                                            <div className="relative py-3">
                                                <FileText className="w-8 h-8 text-blue-500 mx-auto mb-1" />
                                                <p className="text-gray-600 text-sm font-medium truncate">{pdfPreview}</p>
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        clearPdfPreview()
                                                    }}
                                                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors shadow-sm"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="py-6">
                                                <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                                <p className="text-gray-600 text-sm font-medium mb-1">Ajouter un PDF</p>
                                                <p className="text-gray-500 text-xs">Format PDF uniquement</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Titre et Description */}
                                <div className="space-y-3">
                                    <div>
                                        <label htmlFor="titre" className="block text-sm font-semibold text-gray-700 mb-1">
                                            Titre du cours *
                                        </label>
                                        <input
                                            type="text"
                                            id="titre"
                                            name="titre"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-sm shadow-sm"
                                            placeholder="Ex: Introduction à React"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-1">
                                            Description *
                                        </label>
                                        <textarea
                                            id="description"
                                            name="description"
                                            rows={3}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white text-sm shadow-sm resize-none"
                                            placeholder="Décrivez le contenu de votre cours..."
                                        />
                                    </div>
                                </div>

                                {/* Message de statut avec timer */}
                                {message && (
                                    <div className={`p-3 rounded-lg border-l-4 ${message.includes('succès')
                                        ? 'bg-blue-50 text-blue-800 border-blue-500'
                                        : 'bg-red-50 text-red-800 border-red-500'
                                        } relative`}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                {message.includes('succès') ? (
                                                    <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center mr-2">
                                                        <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                                    </div>
                                                ) : (
                                                    <X className="w-4 h-4 mr-2" />
                                                )}
                                                <span className="text-sm">{message}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Bouton de soumission */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg disabled:shadow-none text-sm"
                                >
                                    {loading ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            <span>Création en cours...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Plus className="w-4 h-4" />
                                            <span>Créer le cours</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Liste des cours existants */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-6 bg-gray-600 rounded-full"></div>
                                    <h2 className="text-lg font-bold text-gray-600">
                                        Mes Cours
                                    </h2>
                                </div>
                                <span className="bg-gray-600 bg-opacity-20 text-gray-600 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                                    {cours.length} cours
                                </span>
                            </div>
                        </div>

                        <div className="p-4">
                            <div className="space-y-3 max-h-[500px] overflow-y-auto">
                                {!Array.isArray(cours) || cours.length === 0 ? (
                                    <div className="text-center py-8">
                                        <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                        <p className="text-gray-500 text-sm font-medium">Aucun cours créé pour le moment</p>
                                        <p className="text-gray-400 text-xs mt-1">Commencez par créer votre premier cours !</p>
                                    </div>
                                ) : (
                                    cours.map((cour) => (
                                        <div key={cour.id} className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-all duration-300 bg-white group">
                                            <div className="flex flex-col sm:flex-row items-start gap-3">
                                                {/* Image du cours */}
                                                <div className="relative">
                                                    {cour.photo ? (
                                                        <img
                                                            src={`http://localhost/PLATEFORME/FORMATEURS/BACK/FICHIER/IMAGES/${cour.photo}`}
                                                            alt={cour.titre}
                                                            className="w-16 h-16 object-cover rounded-md shadow-sm group-hover:shadow transition-shadow"
                                                        />
                                                    ) : (
                                                        <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-md flex items-center justify-center shadow-sm">
                                                            <BookOpen className="w-6 h-6 text-gray-500" />
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Contenu textuel */}
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="text-base font-semibold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                                                        {cour.titre}
                                                    </h3>
                                                    <p className="text-gray-600 text-xs mt-1 line-clamp-2">
                                                        {cour.description || 'Aucune description fournie'}
                                                    </p>

                                                    {/* Lien vers le PDF */}
                                                    {cour.contenu && (
                                                        <a
                                                            href={`http://localhost/PLATEFORME/FORMATEURS/BACK/FICHIER/PDF/${cour.contenu}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center space-x-1 text-blue-500 hover:text-blue-700 text-xs mt-1 transition-colors"
                                                        >
                                                            <FileText className="w-3 h-3" />
                                                            <span>Voir le PDF</span>
                                                        </a>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex justify-end items-center gap-2 pt-3 mt-3 border-t border-gray-100">
                                                <button
                                                    onClick={() => {
                                                        setShowQuiz(true)
                                                        setCoursChoisit(cour)
                                                    }}
                                                    className="flex items-center space-x-1 px-3 py-1 text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200 group/btn text-xs"
                                                >
                                                    {/* <Edit className="w-3 h-3 group-hover/btn:scale-110 transition-transform" /> */}
                                                    <span className="font-medium">Quiz</span>
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setIsEditing(true)
                                                        setCoursChoisit(cour)
                                                    }}
                                                    className="flex items-center space-x-1 px-3 py-1 text-blue-600 hover:bg-blue-50 rounded-md transition-all duration-200 group/btn text-xs"
                                                >
                                                    <Edit className="w-3 h-3 group-hover/btn:scale-110 transition-transform" />
                                                    <span className="font-medium">Modifier</span>
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setIsDeleting(true)
                                                        setCoursChoisit(cour)
                                                    }}
                                                    className="flex items-center space-x-1 px-3 py-1 text-red-600 hover:bg-red-50 rounded-md transition-all duration-200 group/btn text-xs"
                                                >
                                                    <Trash2 className="w-3 h-3 group-hover/btn:scale-110 transition-transform" />
                                                    <span className="font-medium">Supprimer</span>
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
        </div>
    )
}

export default Creations
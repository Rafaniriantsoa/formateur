import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const Parametres = () => {
    const [profil, setProfil] = useState({})
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [photoPreview, setPhotoPreview] = useState('')
    const [photoFile, setPhotoFile] = useState(null)
    const fileInputRef = useRef(null)

    // URL de base pour les requêtes API
    const API_BASE_URL = 'http://localhost/PLATEFORME/FORMATEURS/BACK/API/PROFIL'

    // Récupération des données depuis la BDD
    useEffect(() => {
        const recupererProfil = async () => {
            try {
                const reponse = await axios.get(
                    `${API_BASE_URL}/recupererProfil.php`,
                    {
                        withCredentials: true
                    }
                )

                if (reponse.data && reponse.data.status === 200) {
                    setProfil(reponse.data.result)
                    // Si une photo existe, l'utiliser pour l'aperçu
                    if (reponse.data.result.photo) {
                        // Construire l'URL complète de la photo
                        const photoUrl = `http://localhost/PLATEFORME/FORMATEURS/BACK/FICHIER/IMAGES/${reponse.data.result.photo}`
                        setPhotoPreview(photoUrl)
                    }
                } else {
                    console.log('Erreur de récupération du profil')
                    setMessage('Erreur lors de la récupération du profil')
                }
            } catch (error) {
                console.error('Erreur:', error)
                setMessage('Erreur de connexion au serveur')
            }
        }

        recupererProfil()
    }, [])

    // Gestion de la photo de profil
    const handlePhotoChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            // Validation de la taille (5MB max)
            if (file.size > 5 * 1024 * 1024) {
                setMessage('La taille de l\'image ne doit pas dépasser 5MB')
                return
            }

            // Validation du type de fichier
            const allowedTypes = ['image/jpeg', 'image/png', 'image/gif']
            if (!allowedTypes.includes(file.type)) {
                setMessage('Type de fichier non autorisé. Seuls JPEG, PNG et GIF sont acceptés.')
                return
            }

            setPhotoFile(file)
            
            // Créer un aperçu local de la nouvelle image
            const reader = new FileReader()
            reader.onload = (e) => {
                setPhotoPreview(e.target.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        const formData = new FormData(e.target)


        try {
            const response = await axios.post(
                `${API_BASE_URL}/modifierProfil.php`,
                formData,
                {
                    withCredentials: true,
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            )

            console.log('Réponse:', response.data)
            
            if (response.data.status === 200) {
                setMessage(response.data.result)
                // Mettre à jour les données du profil après modification réussie
                if (response.data.newData) {
                    setProfil(response.data.newData)
                }
                
                
                
                // Réinitialiser le fichier photo
                setPhotoFile(null)
            } else {
                setMessage(response.data.result || 'Erreur lors de la modification')
            }

        } catch (error) {
            console.error('Erreur envoi:', error)
            if (error.response && error.response.data) {
                setMessage(error.response.data.result || 'Erreur lors de la modification')
            } else if (error.request) {
                setMessage('Erreur de connexion au serveur')
            } else {
                setMessage('Erreur inattendue')
            }
        } finally {
            setLoading(false)
        }
    }

    const triggerFileInput = () => {
        fileInputRef.current?.click()
    }

    // Réinitialiser la photo
    const handleRemovePhoto = () => {
        setPhotoPreview('')
        setPhotoFile(null)
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* En-tête */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-3">
                        Modifier le Profil
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Mettez à jour vos informations personnelles pour vous présenter
                    </p>
                </div>

                {/* Carte du formulaire */}
                <div className="bg-white shadow-2xl rounded-2xl overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-3">
                        {/* Sidebar Photo */}
                        <div className="bg-gradient-to-b from-blue-600 to-indigo-700 p-8 text-white lg:flex lg:flex-col">
                            <div className="text-center lg:text-left">
                                <h2 className="text-2xl font-bold mb-2">Photo de profil</h2>
                                <p className="text-blue-100 mb-8">Téléchargez une nouvelle photo</p>

                                {/* Aperçu Photo */}
                                <div className="relative mx-auto lg:mx-0 w-48 h-48 mb-6">
                                    <div className="w-full h-full rounded-2xl border-4 border-white border-opacity-20 bg-gray-200 flex items-center justify-center overflow-hidden shadow-lg">
                                        {photoPreview ? (
                                            <img
                                                src={photoPreview}
                                                alt="Aperçu profil"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="text-center">
                                                <svg className="w-16 h-16 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                </svg>
                                                <span className="text-gray-500 text-sm">Aucune photo</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Badge de statut */}
                                    <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-2 shadow-lg">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Boutons Photo */}
                                <div className="space-y-3">
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handlePhotoChange}
                                        name="photo"
                                        accept="image/*"
                                        className="hidden"
                                    />
                                    <button
                                        type="button"
                                        onClick={triggerFileInput}
                                        className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 backdrop-blur-sm border border-white border-opacity-30 flex items-center justify-center space-x-2"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                        </svg>
                                        <span>Changer la photo</span>
                                    </button>
                                    
                                    {photoPreview && (
                                        <button
                                            type="button"
                                            onClick={handleRemovePhoto}
                                            className="w-full bg-red-500 bg-opacity-20 hover:bg-opacity-30 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 backdrop-blur-sm border border-red-300 border-opacity-30 flex items-center justify-center space-x-2"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                            <span>Supprimer la photo</span>
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Statistiques */}
                            {/* <div className="mt-auto pt-8 border-t border-blue-500 border-opacity-30">
                                <div className="flex justify-between text-blue-200 text-sm">
                                    <span>Profil complété</span>
                                    <span className="font-semibold">
                                        {(() => {
                                            const fields = ['nom_prenom', 'email', 'telephone', 'adresse', 'information', 'photo'];
                                            const completed = fields.filter(field => profil[field]).length;
                                            return `${Math.round((completed / fields.length) * 100)}%`;
                                        })()}
                                    </span>
                                </div>
                                <div className="w-full bg-blue-500 bg-opacity-30 rounded-full h-2 mt-2">
                                    <div 
                                        className="bg-white rounded-full h-2 transition-all duration-500"
                                        style={{ 
                                            width: `${(() => {
                                                const fields = ['nom_prenom', 'email', 'telephone', 'adresse', 'information', 'photo'];
                                                const completed = fields.filter(field => profil[field]).length;
                                                return (completed / fields.length) * 100;
                                            })()}%` 
                                        }}
                                    ></div>
                                </div>
                            </div> */}
                        </div>

                        {/* Formulaire Principal */}
                        <div className="lg:col-span-2 p-8">
                            <form onSubmit={handleSubmit} className="space-y-8">
                                {/* Section Informations Personnelles */}
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="w-2 h-8 bg-blue-600 rounded-full"></div>
                                        <h2 className="text-2xl font-bold text-gray-900">
                                            Informations Personnelles
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Nom et Prénom */}
                                        <div className="space-y-2">
                                            <label htmlFor="nom_prenom" className="block text-sm font-semibold text-gray-700">
                                                Nom et Prénom *
                                            </label>
                                            <input
                                                type="text"
                                                id="nom_prenom"
                                                name="nom_prenom"
                                                defaultValue={profil.nom_prenom || ''}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                                                placeholder="Votre nom complet"
                                                required
                                            />
                                        </div>

                                        {/* Email */}
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                                                Email *
                                            </label>
                                            <input
                                                type="text"
                                                id="email"
                                                name="email"
                                                defaultValue={profil.email || ''}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                                                placeholder="votre@email.com"
                                                
                                            />
                                        </div>

                                        {/* Téléphone */}
                                        <div className="space-y-2">
                                            <label htmlFor="telephone" className="block text-sm font-semibold text-gray-700">
                                                Téléphone
                                            </label>
                                            <input
                                                type="tel"
                                                id="telephone"
                                                name="telephone"
                                                defaultValue={profil.telephone || ''}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                                                placeholder="+261 xx xx xxx xx"
                                            />
                                        </div>

                                        {/* Adresse */}
                                        <div className="space-y-2">
                                            <label htmlFor="adresse" className="block text-sm font-semibold text-gray-700">
                                                Adresse
                                            </label>
                                            <input
                                                type="text"
                                                id="adresse"
                                                name="adresse"
                                                defaultValue={profil.adresse || ''}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                                                placeholder="Votre adresse complète"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Section Informations supplémentaires */}
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="w-2 h-8 bg-green-500 rounded-full"></div>
                                        <h2 className="text-2xl font-bold text-gray-900">
                                            À propos de vous
                                        </h2>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="information" className="block text-sm font-semibold text-gray-700">
                                            Informations complémentaires
                                        </label>
                                        <textarea
                                            id="information"
                                            name="information"
                                            defaultValue={profil.information || ''}
                                            rows={4}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 resize-none"
                                            placeholder="Parlez-nous de vous, de vos expériences, de vos passions..."
                                        />
                                        <p className="text-sm text-gray-500">
                                            Ces informations seront visibles sur votre profil public.
                                        </p>
                                    </div>
                                </div>

                                {/* Section Mot de passe */}
                                <div className="space-y-6">
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className="w-2 h-8 bg-orange-500 rounded-full"></div>
                                        <h2 className="text-2xl font-bold text-gray-900">
                                            Sécurité
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Mot de passe */}
                                        <div className="space-y-2">
                                            <label htmlFor="mot_de_passe" className="block text-sm font-semibold text-gray-700">
                                                Nouveau mot de passe
                                            </label>
                                            <input
                                                type="password"
                                                id="mot_de_passe"
                                                name="mot_de_passe"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                                                placeholder="••••••••"
                                            />
                                        </div>

                                        {/* Confirmation mot de passe */}
                                        <div className="space-y-2">
                                            <label htmlFor="c_mot_de_passe" className="block text-sm font-semibold text-gray-700">
                                                Confirmer le mot de passe
                                            </label>
                                            <input
                                                type="password"
                                                id="c_mot_de_passe"
                                                name="c_mot_de_passe"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                                                placeholder="••••••••"
                                            />
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Laissez ces champs vides si vous ne souhaitez pas modifier votre mot de passe.
                                    </p>
                                </div>

                                {/* Message de statut */}
                                {message && (
                                    <div className={`p-4 rounded-xl border-l-4 ${
                                        message.includes('succès') || message.includes('effectuée') 
                                            ? 'bg-green-50 text-green-800 border-green-500' 
                                            : 'bg-red-50 text-red-800 border-red-500'
                                    }`}>
                                        <div className="flex items-center">
                                            {message.includes('succès') || message.includes('effectuée') ? (
                                                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                            ) : (
                                                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                </svg>
                                            )}
                                            <span>{message}</span>
                                        </div>
                                    </div>
                                )}

                                {/* Boutons d'action */}
                                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
                                    <button
                                        onClick={() => window.history.back()}
                                        type="button"
                                        className="flex-1 px-6 py-3 border border-gray-300 text-xs sm:text-sm text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200"
                                    >
                                        Annuler
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 flex items-center justify-center space-x-2 shadow-lg"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                <span>Modification en cours...</span>
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span className='text-xs sm:text-sm'>Mettre à jour le profil</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default Parametres;
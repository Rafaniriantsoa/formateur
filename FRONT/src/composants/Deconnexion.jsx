import React, { useState } from 'react'
import axios from 'axios';
import { LogOut, ShieldQuestion, CheckCircle, XCircle } from 'lucide-react';

const Deconnexion = () => {
  const URL = 'http://localhost/PLATEFORME/FORMATEURS/BACK/API/DECONNEXION/deconnexion.php?deconnexion=ok';
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const deconnecter = async () => {
    setIsLoading(true);
    try {
      await axios.post(URL, {}, {
        withCredentials: true
      });
      // Redirection après déconnexion réussie
      window.location.href = "http://localhost/PLATEFORME/FORMATEURS/connexion.php";
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      setIsLoading(false);
    }
  }

  const handleDeconnexion = () => {
    setShowConfirmation(true);
  }

  const handleCancel = () => {
    setShowConfirmation(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Carte principale */}
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Icône */}
          <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <LogOut className="w-10 h-10 text-white" />
          </div>

          {/* Titre */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Déconnexion
          </h1>
          
          {/* Message */}
          <p className="text-gray-600 mb-8">
            Êtes-vous sûr de vouloir vous déconnecter de votre espace formateur ?
          </p>

          {/* Bouton de déconnexion */}
          <button
            onClick={handleDeconnexion}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Déconnexion...
              </>
            ) : (
              <>
                <LogOut className="w-5 h-5" />
                Se déconnecter
              </>
            )}
          </button>

          {/* Lien retour */}
          <button
            onClick={() => window.history.back()}
            className="w-full mt-4 text-gray-600 hover:text-gray-800 font-medium py-3 rounded-xl transition-colors duration-200"
          >
            Retour à l'accueil
          </button>
        </div>

        {/* Modal de confirmation */}
        {showConfirmation && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full mx-auto">
              {/* Icône d'avertissement */}
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldQuestion className="w-8 h-8 text-yellow-600" />
              </div>

              {/* Titre */}
              <h3 className="text-lg font-bold text-gray-900 text-center mb-2">
                Confirmation requise
              </h3>

              {/* Message */}
              <p className="text-gray-600 text-center mb-6">
                Voulez-vous vraiment vous déconnecter ? Vous devrez vous reconnecter pour accéder à votre espace.
              </p>

              {/* Boutons d'action */}
              <div className="flex gap-3">
                <button
                  onClick={handleCancel}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-3 px-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <XCircle className="w-4 h-4" />
                  Annuler
                </button>
                <button
                  onClick={deconnecter}
                  disabled={isLoading}
                  className="flex-1 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <CheckCircle className="w-4 h-4" />
                  {isLoading ? '...' : 'Confirmer'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Deconnexion;
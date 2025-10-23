import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  User,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
const ProfilFormateur = () => {

  const [profil, setProfil] = useState(null);
  const [error, setError] = useState('');



  useEffect(() => {
    const fetchProfil = async () => {
      try {

        const response = await axios.get(
          // C:\xampp\htdocs\PLATEFORME\FORMATEURS\BACK\API\PROFIL\recupererProfil.php
          'http://localhost/PLATEFORME/FORMATEURS/BACK/API/PROFIL/recupererProfil.php',
          {
            withCredentials: true
          }
        );

        if (response.data && !response.data.error) {
          console.log(response.data)
          setProfil(response.data.result);
        } else {
          setError(response.data?.error || 'Erreur API');
        }

      } catch (error) {
        console.error('Erreur détaillée:', error);
        setError('Impossible de charger le profil');
      }

    };

    fetchProfil();

  }, []);


  if (!profil) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
        <div className="text-center">
          <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Profil non trouvé</h3>
          <p className="text-gray-600">Impossible de charger les données du profil</p>
        </div>
      </div>
    );
  }

  return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">

      {/* En-tête */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mon Profil</h1>
        <p className="text-gray-600 text-lg">Votre espace formateur</p>
      </div>

      <div className="m-auto w-full lg:w-[60%] gap-8">

        {/* Contenu principal */}

        <div className="lg:col-span-3">

          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <div className="text-center">
              <div className="relative inline-block mb-4">
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center mx-auto overflow-hidden border-4 border-white shadow-xl">
                  {profil.photo ? (
                    <img
                      src={`http://localhost/PLATEFORME/FORMATEURS/BACK/${profil.photo}`}
                      alt="Photo de profil"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-16 h-16 text-blue-400" />
                  )}
                </div>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-1">{profil.nom_prenom}</h2>
              <p className="text-blue-600 font-medium mb-3">Formateur</p>
            </div>
            {/* Section À propos */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">À propos de moi</h2>
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {profil.information || "Aucune information disponible."}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                {/* <Mail className="w-5 h-5 text-blue-500" /> */}
                Contact
              </h3>

              <div className="space-y-3">
                
                {profil.email && (
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                    <Mail className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-sm text-green-900">{profil.email}</p>
                    </div>
                  </div>
                )}

                {profil.telephone && (
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                    <Phone className="w-4 h-4 text-green-600" />
                    <div>
                      <p className="text-sm text-green-900">{profil.telephone}</p>
                    </div>
                  </div>
                )}

                {profil.adresse && (
                  <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                    <MapPin className="w-4 h-4 text-red-600" />
                    <div>
                      <p className="text-sm text-red-900">{profil.adresse}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

}
export default ProfilFormateur;
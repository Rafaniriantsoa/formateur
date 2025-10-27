import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BookOpen,
  Users,
  FileText,
  Search,
} from 'lucide-react';

const Tableau_de_bord = () => {

  const API_BASE_URL = 'http://localhost/PLATEFORME/FORMATEURS/BACK/API/COURS/listerCours.php'

  const [courses, setCourses] = useState([]);

  // Appel API

  useEffect(() => {
    const recupererCours = async () => {
      try {
        const reponse = await axios.get(
          `${API_BASE_URL}`,
          {
            withCredentials: true
          }
        )

        if (reponse.data && reponse.data.status === 200) {
          setCourses(reponse.data.result)
          // Si une photo existe, l'utiliser pour l'aperçu
        } else {
          console.log('Erreur de récupération du profil')
          setMessage('Erreur lors de la récupération du profil')
        }
      } catch (error) {
        console.error('Erreur:', error)
        setMessage('Erreur de connexion au serveur')
      }
    }

    recupererCours()

  }, []);

  console.log(courses)

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );

  

  return (
    <div className="min-h-screen rounded-xl bg-gray-50 ">

      <div className="mt-12 p-5 ">
        {/* Main content */}
        <main className="p-">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Cours créés"
              value={courses.length}
              icon={BookOpen}
              color="bg-blue-500"
            />
            <StatCard
              title="Étudiants inscrits"
              value={0}
              icon={Users}
              color="bg-green-500"
            />
            <StatCard
              title="Cours actifs"
              value={0}
              icon={FileText}
              color="bg-purple-500"
            />
          </div>

          {/* Courses Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">
                  Mes cours créés
                </h2>
                <div className="relative">
                  <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

              </div>
            </div>

            {/* Courses Grid */}
            <div className="p-6">
              {courses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {courses.map(course => (
                    <div
                      key={course.id}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100"
                    >
                      {/* Image du cours */}
                      <div className="relative h-48 bg-gray-200 overflow-hidden">
                        <img
                          src={`http://localhost/PLATEFORME/FORMATEURS/BACK/FICHIER/IMAGES/${course.photo}`}
                          alt={course.title || "Image du cours"}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        {/* Badge statut */}
                        <div className="absolute top-3 right-3">
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                            {course.status || "Actif"}
                          </span>
                        </div>
                      </div>

                      {/* Contenu de la carte */}
                      <div className="p-5">
                        {/* Titre du cours */}
                        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                          {course.titre || "..."}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                          {course.description || "..."}
                        </p>

                        {/* Statistiques */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center text-sm text-gray-500">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                            </svg>
                            <span>0 inscrits</span>
                          </div>

                        
                        </div>

                        {/* Bouton d'action */}
                        <div className="flex justify-between items-center">
                          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
                            {course.published ? "Dépublier" : "Publier"}
                          </button>

                          {/* Actions supplémentaires */}
                          <div className="flex space-x-2">
                            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                              </svg>
                            </button>
                            <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun cours créé</h3>
                  <p className="text-gray-500 mb-6">Commencez par créer votre premier cours</p>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Créer un cours
                  </button>
                </div>

              )}
            </div>
          </div>
        </main>
      </div>


    </div>
  );
};

export default Tableau_de_bord;
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Users, 
  TrendingUp, 
  BarChart3, 
  Clock, 
  Eye,
  Download,
  MoreHorizontal,
  Plus,
  PlayCircle,
  Edit3,
  Target
} from 'lucide-react';

const TableauDeBord = () => {
  const [stats, setStats] = useState({
    totalEtudiants: 0,
    coursActifs: 0,
    progressionMoyenne: 0,
    completionRate: 0
  });

  const [mesCours, setMesCours] = useState([]);
  const [progressionEtudiants, setProgressionEtudiants] = useState([]);

  // Données simulées - à remplacer par votre API
  useEffect(() => {
    setStats({
      totalEtudiants: 156,
      coursActifs: 8,
      progressionMoyenne: 72,
      completionRate: 68
    });

    setMesCours([
      { 
        id: 1, 
        titre: 'React Avancé', 
        etudiants: 45, 
        progression: 85,
        dateCreation: '15 Jan 2024',
        modules: 12,
        vues: 1240,
        statut: 'actif'
      },
      { 
        id: 2, 
        titre: 'Node.js Fondamentaux', 
        etudiants: 32, 
        progression: 62,
        dateCreation: '12 Jan 2024',
        modules: 8,
        vues: 890,
        statut: 'actif'
      },
      { 
        id: 3, 
        titre: 'Base de données SQL', 
        etudiants: 28, 
        progression: 45,
        dateCreation: '10 Jan 2024',
        modules: 10,
        vues: 756,
        statut: 'brouillon'
      },
      { 
        id: 4, 
        titre: 'UI/UX Design', 
        etudiants: 19, 
        progression: 91,
        dateCreation: '08 Jan 2024',
        modules: 6,
        vues: 1120,
        statut: 'actif'
      }
    ]);

    setProgressionEtudiants([
      { nom: 'React Avancé', progression: 85, etudiantsCompletes: 38, totalEtudiants: 45 },
      { nom: 'Node.js Fondamentaux', progression: 62, etudiantsCompletes: 20, totalEtudiants: 32 },
      { nom: 'Base de données SQL', progression: 45, etudiantsCompletes: 12, totalEtudiants: 28 },
      { nom: 'UI/UX Design', progression: 91, etudiantsCompletes: 17, totalEtudiants: 19 }
    ]);

    
  }, []);

  const StatCard = ({ icon: Icon, title, value, subtitle, trend, color }) => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className={`text-xs font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
            <span className="text-xs text-gray-500">{subtitle}</span>
          </div>
        </div>
        <div className={`p-3 rounded-xl ${color} shadow-sm`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  const getStatusColor = (statut) => {
    const colors = {
      actif: 'bg-green-100 text-green-800',
      brouillon: 'bg-yellow-100 text-yellow-800',
      archive: 'bg-gray-100 text-gray-800'
    };
    return colors[statut] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50/30 p-6">
      {/* En-tête */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
            <p className="text-gray-600 mt-1">Vue d'ensemble de vos cours et statistiques</p>
          </div>
          <button className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl px-4 py-2.5 text-sm font-medium hover:shadow-lg transition-all mt-4 sm:mt-0">
            <Plus className="w-4 h-4" />
            Nouveau cours
          </button>
        </div>
      </div>

      {/* Cartes de statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Users}
          title="Étudiants total"
          value={stats.totalEtudiants}
          subtitle="ce mois"
          trend={12}
          color="bg-gradient-to-r from-blue-500 to-blue-600"
        />
        <StatCard
          icon={BookOpen}
          title="Cours actifs"
          value={stats.coursActifs}
          subtitle="sur 12 total"
          trend={8}
          color="bg-gradient-to-r from-green-500 to-green-600"
        />
        <StatCard
          icon={TrendingUp}
          title="Progression moyenne"
          value={`${stats.progressionMoyenne}%`}
          subtitle="tous cours"
          trend={5}
          color="bg-gradient-to-r from-purple-500 to-purple-600"
        />
        <StatCard
          icon={Target}
          title="Taux de complétion"
          value={`${stats.completionRate}%`}
          subtitle="moyenne"
          trend={3}
          color="bg-gradient-to-r from-orange-500 to-orange-600"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Mes cours - Accès rapide */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Mes cours récents</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  Voir tous les cours
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {mesCours.map((cours) => (
                  <div key={cours.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-blue-200 hover:bg-blue-50/30 transition-all duration-200 group">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">
                            {cours.titre}
                          </h3>
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(cours.statut)}`}>
                            {cours.statut}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {cours.etudiants} étudiants
                          </span>
                          <span>•</span>
                          <span>{cours.modules} modules</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {cours.vues} vues
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {/* Barre de progression */}
                      <div className="text-right min-w-24">
                        <div className="w-24 bg-gray-200 rounded-full h-2 mb-1">
                          <div 
                            className="bg-green-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${cours.progression}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{cours.progression}%</span>
                      </div>
                      
                      {/* Actions rapides */}
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600">
                          <PlayCircle className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques de progression des étudiants */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Progression par cours</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                <BarChart3 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              {progressionEtudiants.map((cours, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900 truncate pr-2">
                      {cours.nom}
                    </span>
                    <span className="text-sm text-gray-600 whitespace-nowrap">
                      {cours.etudiantsCompletes}/{cours.totalEtudiants}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${cours.progression}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Progression moyenne</span>
                    <span className="font-medium text-gray-700">{cours.progression}%</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Résumé statistique */}
            <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <h3 className="font-semibold text-blue-900 text-sm mb-2">Performance globale</h3>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-blue-700">Meilleur cours</p>
                  <p className="font-semibold text-blue-900">UI/UX Design (91%)</p>
                </div>
                <div>
                  <p className="text-blue-700">Étudiants actifs</p>
                  <p className="font-semibold text-blue-900">124/156</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions rapides en bas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8" />
            <div>
              <h3 className="font-semibold">Gérer les cours</h3>
              <p className="text-blue-100 text-sm">Créer, modifier, organiser</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8" />
            <div>
              <h3 className="font-semibold">Vos étudiants</h3>
              <p className="text-green-100 text-sm">Suivi et progression</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-8 h-8" />
            <div>
              <h3 className="font-semibold">Analyses détaillées</h3>
              <p className="text-purple-100 text-sm">Rapports avancés</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableauDeBord;
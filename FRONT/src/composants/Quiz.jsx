import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react'

const Quiz = ({ onClose, titreCours, idCours }) => {
  const [question, setQuestion] = useState('');
  const [answers, setAnswers] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [quizzes, setQuizzes] = useState([]);
  const [message, setMessage] = useState('');

  // État pour stocker la liste des tâches
  const [tasks, setTasks] = useState([]);
  // État pour stocker la nouvelle tâche en cours de saisie
  const [newTask, setNewTask] = useState('');
  // État pour suivre la tâche sélectionnée
  const [selectedTask, setSelectedTask] = useState(null);

  // Fonction pour ajouter une nouvelle tâche
  const addTask = () => {
    if (newTask.trim() !== '') {
      // Crée un nouvel objet tâche avec un ID unique, le texte, et un état non complété
      const task = {
        id: Date.now(), // Utilise le timestamp comme ID unique
        text: newTask,
        isCorrect: false // Indique si c'est la "bonne réponse"
      };
      // Ajoute la nouvelle tâche au début du tableau
      setTasks([task, ...tasks]);
      // Réinitialise le champ de saisie
      setNewTask('');
    }
  };

  // Fonction pour supprimer une tâche
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
    // Si la tâche supprimée était sélectionnée, on désélectionne
    if (selectedTask && selectedTask.id === id) {
      setSelectedTask(null);
    }
  };

  // Fonction pour sélectionner une tâche comme "bonne réponse"
  const selectAsCorrect = (task) => {
    // D'abord, on désélectionne toutes les tâches
    const updatedTasks = tasks.map(t => ({ ...t, isCorrect: false }));
    // Ensuite, on marque la tâche sélectionnée comme correcte
    const finalTasks = updatedTasks.map(t =>
      t.id === task.id ? { ...t, isCorrect: true } : t
    );
    setTasks(finalTasks);
    setSelectedTask(task);
  };

  // Fonction pour gérer la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();
    addTask();
  };

  // Fonction pour créer le quiz final
  const createQuiz = () => {
    // Vérifier qu'il y a au moins une tâche avec une bonne réponse sélectionnée
    const correctTasks = tasks.filter(task => task.isCorrect);
    
    if (tasks.length === 0) {
      setMessage('Veuillez ajouter au moins une question au quiz.');
      return;
    }

    if (correctTasks.length === 0) {
      setMessage('Veuillez sélectionner une bonne réponse pour au moins une question.');
      return;
    }

    // Créer l'objet quiz
    const newQuiz = {
      id: Date.now(),
      titre: `Quiz - ${titreCours}`,
      idCours: idCours,
      dateCreation: new Date().toLocaleDateString('fr-FR'),
      questions: tasks.map(task => ({
        id: task.id,
        question: task.text,
        estCorrecte: task.isCorrect
      }))
    };

    // Ajouter le quiz à la liste
    setQuizzes([newQuiz, ...quizzes]);
    
    // Afficher un message de succès
    setMessage('Quiz créé avec succès !');
    
    // Réinitialiser les tâches
    setTasks([]);
    
    // Scroll vers la section des quiz créés
    setTimeout(() => {
      const quizSection = document.getElementById('quiz-created-section');
      if (quizSection) {
        quizSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Fonction pour supprimer un quiz
  const deleteQuiz = (quizId) => {
    setQuizzes(quizzes.filter(quiz => quiz.id !== quizId));
    setMessage('Quiz supprimé avec succès.');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl w-full max-w-6xl max-h-[95vh] overflow-y-auto">
        {/* En-tête avec bouton fermer */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Créateur de Quiz du cours {titreCours} {idCours}</h1>
          <button
            onClick={onClose}
            className="bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center transition duration-200"
          >
            <X />
          </button>
        </div>

        <div className="p-6">
          {message && (
            <div className={`p-3 mb-4 rounded-lg ${message.includes('succès')
              ? 'bg-green-100 text-green-800 border border-green-200'
              : 'bg-red-100 text-red-800 border border-red-200'
              }`}>
              {message}
            </div>
          )}

          <div className="max-w-4xl mx-auto">
            {/* Section création de questions */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Créer vos questions</h2>
              
              {/* Conteneur principal */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                {/* Formulaire d'ajout de tâche */}
                <form onSubmit={handleSubmit} className="mb-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newTask}
                      onChange={(e) => setNewTask(e.target.value)}
                      placeholder="Saisissez votre question..."
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                    >
                      Ajouter
                    </button>
                  </div>
                </form>

                {/* Liste des tâches */}
                <div className="space-y-4">
                  {tasks.length === 0 ? (
                    <p className="text-center text-gray-500 py-4">Aucune question ajoutée pour le moment !</p>
                  ) : (
                    tasks.map(task => (
                      <div
                        key={task.id}
                        className={`p-4 border rounded-lg transition-all ${task.isCorrect ? 'bg-green-50 border-green-300 ring-2 ring-green-400' : 'bg-white border-gray-200'
                          }`}
                      >
                        {/* Texte de la tâche */}
                        <div className="text-gray-800 mb-3 font-medium">
                          {task.text}
                        </div>

                        {/* Section des boutons d'action */}
                        <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
                          {/* Indicateur de "bonne réponse" */}
                          {task.isCorrect && (
                            <span className="bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full flex items-center">
                              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              Bonne réponse
                            </span>
                          )}

                          {/* Bouton pour sélectionner comme "bonne réponse" */}
                          <button
                            onClick={() => selectAsCorrect(task)}
                            className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center ${task.isCorrect
                                ? 'bg-green-500 text-white hover:bg-green-600'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                              }`}
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {task.isCorrect ? 'Sélectionnée' : 'Sélectionner'}
                          </button>

                          {/* Bouton de suppression */}
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded text-sm font-medium transition-colors flex items-center"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Supprimer
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Bouton de création du quiz */}
                {tasks.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-600">
                        <span className="mr-4">Total: {tasks.length} question(s)</span>
                        <span className="text-green-600 font-medium">
                          Bonnes réponses: {tasks.filter(t => t.isCorrect).length}
                        </span>
                      </div>
                      <button
                        onClick={createQuiz}
                        className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Créer le Quiz
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* AJOUTER ICI L'AFFICHAGE DU QUIZ OBTENU APRES LA CREATION */}
            <div id="quiz-created-section" className="mt-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Quiz Créés</h2>
              
              {quizzes.length === 0 ? (
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-gray-500">Aucun quiz créé pour le moment.</p>
                  <p className="text-gray-400 text-sm mt-2">Créez votre premier quiz en ajoutant des questions ci-dessus.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {quizzes.map(quiz => (
                    <div key={quiz.id} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">{quiz.titre}</h3>
                          <p className="text-sm text-gray-600">Cours: {titreCours} (ID: {quiz.idCours})</p>
                          <p className="text-xs text-gray-500">Créé le: {quiz.dateCreation}</p>
                        </div>
                        <button
                          onClick={() => deleteQuiz(quiz.id)}
                          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors"
                          title="Supprimer le quiz"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        {quiz.questions.map((q, index) => (
                          <div
                            key={q.id}
                            className={`p-3 rounded-lg border ${q.estCorrecte
                                ? 'bg-green-50 border-green-200'
                                : 'bg-gray-50 border-gray-200'
                              }`}
                          >
                            <div className="flex items-start">
                              <span className="font-medium text-gray-700 mr-2">{index + 1}.</span>
                              <span className="text-gray-800 flex-1">{q.question}</span>
                              {q.estCorrecte && (
                                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full ml-2 flex items-center">
                                  <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                  Bonne réponse
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Total: {quiz.questions.length} questions</span>
                          <span className="text-green-600 font-medium">
                            Questions avec bonne réponse: {quiz.questions.filter(q => q.estCorrecte).length}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
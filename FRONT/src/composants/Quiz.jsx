import React, { useState, useEffect } from 'react';

const Quiz = ({ onClose }) => {
  const [question, setQuestion] = useState('');
  const [answers, setAnswers] = useState(['', '', '', '']);
  const [correctAnswer, setCorrectAnswer] = useState(0);
  const [quizzes, setQuizzes] = useState([]);
  const [message, setMessage] = useState('');

  // Charger les quiz depuis le localStorage au montage
  useEffect(() => {
    const savedQuizzes = localStorage.getItem('quizzes');
    if (savedQuizzes) {
      setQuizzes(JSON.parse(savedQuizzes));
    }
  }, []);

  // Sauvegarder les quiz dans le localStorage à chaque modification
  useEffect(() => {
    localStorage.setItem('quizzes', JSON.stringify(quizzes));
  }, [quizzes]);

  const handleQuestionChange = (e) => {
    setQuestion(e.target.value);
    setMessage('');
  };

  const handleAnswerChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
    setMessage('');
  };

  const handleCorrectAnswerChange = (index) => {
    setCorrectAnswer(index);
  };

  const handleAddQuiz = () => {
    if (question.trim() === '') {
      setMessage('Veuillez saisir une question');
      return;
    }

    const filteredAnswers = answers.filter(answer => answer.trim() !== '');
    if (filteredAnswers.length < 2) {
      setMessage('Veuillez saisir au moins deux réponses');
      return;
    }

    const newQuiz = {
      id: Date.now(),
      question: question.trim(),
      answers: filteredAnswers,
      correctAnswer: correctAnswer
    };

    setQuizzes([...quizzes, newQuiz]);
    setQuestion('');
    setAnswers(['', '', '', '']);
    setCorrectAnswer(0);
    setMessage('Quiz ajouté avec succès!');
  };

  const handleDeleteQuiz = (id) => {
    setQuizzes(quizzes.filter(quiz => quiz.id !== id));
    setMessage('Quiz supprimé avec succès!');
  };

  const clearForm = () => {
    setQuestion('');
    setAnswers(['', '', '', '']);
    setCorrectAnswer(0);
    setMessage('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl w-full max-w-6xl max-h-[95vh] overflow-y-auto">
        {/* En-tête avec bouton fermer */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Créateur de Quiz</h1>
          <button
            onClick={onClose}
            className="bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center transition duration-200"
          >
            ×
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Colonne gauche - Formulaire de création */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-6 text-gray-800 border-b pb-2">
                Créer un nouveau quiz
              </h2>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-3">
                  Question :
                </label>
                <input
                  type="text"
                  value={question}
                  onChange={handleQuestionChange}
                  placeholder="Entrez votre question..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-3">
                  Réponses :
                </label>
                <div className="space-y-3">
                  {answers.map((answer, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={correctAnswer === index}
                        onChange={() => handleCorrectAnswerChange(index)}
                        className="h-5 w-5 text-blue-500"
                        disabled={answer.trim() === ''}
                      />
                      <input
                        type="text"
                        value={answer}
                        onChange={(e) => handleAnswerChange(index, e.target.value)}
                        placeholder={`Réponse ${index + 1}`}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      {answer.trim() !== '' && correctAnswer === index && (
                        <span className="text-green-500 text-sm font-medium whitespace-nowrap">
                          ✓ Correcte
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleAddQuiz}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
                >
                  Ajouter le Quiz
                </button>
                <button
                  onClick={clearForm}
                  className="px-4 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition duration-200"
                >
                  Effacer
                </button>
              </div>
            </div>

            {/* Colonne droite - Liste des quiz */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800 border-b pb-2">
                  Quiz Créés ({quizzes.length})
                </h2>
                {quizzes.length > 0 && (
                  <span className="text-sm text-gray-500">
                    {quizzes.length} question{quizzes.length > 1 ? 's' : ''}
                  </span>
                )}
              </div>

              {quizzes.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">📝</div>
                  <p className="text-gray-500 text-lg">Aucun quiz créé pour le moment</p>
                  <p className="text-gray-400 text-sm mt-2">
                    Commencez par créer votre premier quiz !
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  {quizzes.map((quiz) => (
                    <div key={quiz.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition duration-200">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-gray-800 flex-1 pr-4">
                          {quiz.question}
                        </h3>
                        <button
                          onClick={() => handleDeleteQuiz(quiz.id)}
                          className="text-red-500 hover:text-red-700 font-medium text-sm whitespace-nowrap"
                        >
                          Supprimer
                        </button>
                      </div>

                      <div className="space-y-2">
                        {quiz.answers.map((answer, index) => (
                          <div
                            key={index}
                            className={`p-2 rounded-md border ${index === quiz.correctAnswer
                                ? 'bg-green-50 border-green-200'
                                : 'bg-gray-50 border-gray-200'
                              }`}
                          >
                            <div className="flex items-center">
                              {index === quiz.correctAnswer && (
                                <span className="text-green-500 font-bold mr-2">✓</span>
                              )}
                              <span className={
                                index === quiz.correctAnswer
                                  ? 'text-green-700 font-medium'
                                  : 'text-gray-700'
                              }>
                                {answer}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 text-xs text-gray-500 flex justify-between items-center">
                        <span>
                          Réponse correcte: <strong>{quiz.answers[quiz.correctAnswer]}</strong>
                        </span>
                        <span className="text-gray-400">
                          {quiz.answers.length} réponse{quiz.answers.length > 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Boutons d'action en bas */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between">
            <button
              onClick={clearForm}
              className="px-6 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition duration-200"
            >
              Tout effacer
            </button>
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition duration-200"
              >
                Fermer
              </button>
              <button
                onClick={() => {
                  if (quizzes.length > 0) {
                    setMessage(`Quiz sauvegardé ! ${quizzes.length} question${quizzes.length > 1 ? 's' : ''} créée${quizzes.length > 1 ? 's' : ''}`);
                  }
                  onClose();
                }}
                className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition duration-200"
              >
                Sauvegarder et Fermer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
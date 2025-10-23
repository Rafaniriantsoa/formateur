import { useState } from 'react';
import { Edit, Trash2, X, Save, CheckCircle } from 'lucide-react';

// État pour gérer les interfaces
const [editingCourse, setEditingCourse] = useState(null);
const [deletingCourse, setDeletingCourse] = useState(null);

// Fonctions de gestion
const handleEdit = (cour) => {
    setEditingCourse(cour);
};

const handleDelete = (cour) => {
    setDeletingCourse(cour);
};

const handleSaveEdit = async () => {
    try {
        // Logique pour sauvegarder les modifications
        await updateCourse(editingCourse);
        setEditingCourse(null);
    } catch (error) {
        console.error('Erreur lors de la modification:', error);
    }
};

const handleConfirmDelete = async () => {
    try {
        // Logique pour supprimer le cours
        await deleteCourse(deletingCourse.id);
        setDeletingCourse(null);
    } catch (error) {
        console.error('Erreur lors de la suppression:', error);
    }
};

const handleCancel = () => {
    setEditingCourse(null);
    setDeletingCourse(null);
};

// Interface de modification
const EditInterface = ({ course, onSave, onCancel }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Modifier le cours</h3>
                <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
                    <X className="w-5 h-5" />
                </button>
            </div>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Titre
                    </label>
                    <input
                        type="text"
                        value={course.titre}
                        onChange={(e) => setEditingCourse({...course, titre: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                    </label>
                    <textarea
                        value={course.description}
                        onChange={(e) => setEditingCourse({...course, description: e.target.value})}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                
                {/* Ajoutez d'autres champs si nécessaire */}
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
                <button
                    onClick={onCancel}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                    Annuler
                </button>
                <button
                    onClick={onSave}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2"
                >
                    <Save className="w-4 h-4" />
                    Sauvegarder
                </button>
            </div>
        </div>
    </div>
);


import { useState } from 'react';
import { Edit, Trash2, X, Save, CheckCircle, EqualApproximately } from 'lucide-react';

// Interface de confirmation de suppression
const SupprimerCours = ({ idCours, titreCours, cacher }) => {


    const [annuler, setAnnuler] = useState(false)


    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-md p-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-red-100 rounded-full">
                        <Trash2 className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Confirmer la suppression</h3>
                </div>

                <p className="text-gray-600 mb-6">
                    Êtes-vous sûr de vouloir supprimer le cours <strong>"{titreCours} {idCours}"</strong> ?
                    Cette action est irréversible.
                </p>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={() => {
                            
                            cacher = annuler

                            console.log(cacher)
                        }}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                        Annuler
                    </button>
                    <button
                        // onClick={onConfirm}
                        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 flex items-center gap-2"
                    >
                        <CheckCircle className="w-4 h-4" />
                        Supprimer
                    </button>
                </div>
            </div>
        </div>

    )
};

export default SupprimerCours
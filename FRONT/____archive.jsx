import axios from 'axios'
import React, { useState } from 'react'

const CreationCours = () => {
  const [titre, setTitre] = useState('')
  const [description, setDescription] = useState('')

  const send = async (a, b) => {
    try {
      // Utiliser FormData pour envoyer comme formulaire classique
      const formData = new FormData()
      formData.append('titre', a)
      formData.append('description', b)

      const response = await axios.post(
        'http://localhost/backend/formateurs/api/cours/creerCours.php',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      )
      
      console.log('Réponse du serveur:', response.data)
      alert('Cours créé avec succès!')
      
    } catch (error) {
      console.error('Erreur:', error)
      alert('Erreur lors de la création du cours')
    }
  }

  return (
    <div className='p-5'>
      <div className='p-6'>
        <input 
          type="text" 
          placeholder='titre' 
          className='border p-2'
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
      </div>
      <div className='p-6'>
        <textarea 
          placeholder='description' 
          className='border p-2'
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div>
        <button 
          className='p-5 bg-green-800 text-white'
          onClick={() => send(titre, description)}
        >
          créer
        </button>
      </div>
    </div>
  )
}

export default CreationCours
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { BrowserRouter,Routes, Route } from 'react-router-dom'

import Etudiants from './composants/Etudiants.jsx'
import Profil from './composants/Profil.jsx'
import Tableau_de_bord from './composants/Tableau_de_bord.jsx'
import Creations from './composants/Creations.jsx'
import Deconnexion from './composants/Deconnexion.jsx'
import Parametres from './composants/Parametres.jsx'

import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App/>}>
          <Route path='/' element={<Tableau_de_bord/>} />
          <Route path='etudiants' element={<Etudiants/>} />
          <Route path='creations' element={<Creations/>} />
          <Route path='profil' element={<Profil/>} />
          <Route path='parametres' element={<Parametres/>} />
          <Route path='deconnexion' element={<Deconnexion/>} />
        </Route>
      </Routes>
    </BrowserRouter>

  </StrictMode>
)


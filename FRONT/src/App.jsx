import { useState } from 'react'

import './App.css'
import FormateursNav from './composants/FormateursNav'
import { Outlet } from 'react-router-dom'

function App() {

  return (
    <>
      <FormateursNav/>
      <main>
        <Outlet/>
      </main>
    </>
  )
}

export default App  

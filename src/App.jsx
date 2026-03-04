import React from 'react'
import Caja from './components/caja'
import MatematicasMagicas from './components/matematicasmagicas'
import TarjetaUsuario from './components/tarjetausuario'
import BotonLike from './components/botonlike'
import PostConEfecto from './components/postconefecto'
import { useState } from 'react'

const App = () => {
  
  return (
    <>
      <Caja />
      <MatematicasMagicas />
      <h1>Lista de jugadores</h1>
      {/*!le pasamos los props como si fueran atributos Html!*/} <TarjetaUsuario nombre="Marcos" juegoFavorito="minecraft" /> <TarjetaUsuario nombre="sofia" juegoFavorito="elden"/>
      <BotonLike/>
      <PostConEfecto/>

    </>
  )
}

export default App
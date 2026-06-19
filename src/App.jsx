import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function Botao(text) {
  return (
    <button
    style={{
      backgroundColor:"#F2A900" ,
      color:  "#0D2248",
      padding: "10px 24px",
      fontweight: "bold",
      border: "none",
    }}
    >
      {"SALVE RAPAZIADA!"}
    </button>
  )
  
}


function App() {
  
  return (
    <>
    <i><h2>Wilian Manuel</h2></i>
     <div>
      <Botao text="SALVE RAPAZIADA!" />
     </div>
    </>
  )
}

export default App

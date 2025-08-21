import { useState } from 'react'
import Navbar from "./components/Navbar";
import ItemListContainer from "./components/ItemListContainer";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <ItemListContainer title="¡Bienvenido! Con la compra de un caramelo te llevas una RTX 5090TI" />
      
    </>
  )
}

export default App

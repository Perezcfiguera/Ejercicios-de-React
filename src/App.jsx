
import './App.scss'
import { TarjetaProducto } from './components/tarjetaProducto'
import { BotonPersonalizado } from './components/boton'
const mensaje = () => alert ("prueba de boton")
function App() {
 

  return (
    <>
      <div className="container py-4 px-3 mx-auto">
      <h1>Hello, Bootstrap and Vite!</h1>
      <button className="btn btn-primary">Primary button</button>
      <TarjetaProducto nombre="Mclaren F1" precio= {2000} disponible= {true}/>
      <BotonPersonalizado texto="hola" color="blue" handleClick={mensaje}/>
    </div>
    </>
  )
}

export default App

import { useState } from "react"
import { Boton } from "./Components/Boton"
import { Formulario } from "./Components/formulario"
import { Calculadora } from "./Components/Calculadora"
import TarjetaUsuario from "./Components/TarjetaUsuario"
import TarjetaProducto from "./Components/TarjetaProducto"
import PruebaInteractiva from "./Components/PruebaInteractiva"
import { Tablas } from "./Components/tablas"
import { Series } from "./Components/Series"
import { Catalogo } from "./Components/Catalogo"

import { Routes, Route } from "react-router-dom"
import Menu from "./Components/Menu"
import Inicio from "./pages/Inicio"
import Productos from "./pages/Producto"
import Contacto from "./pages/Contacto"

import PokeApiTable from "./pages/PokeApiTable"
import Demonslayer from "./pages/demonslayer"
import RickAndMorty from "./pages/RickAndMorty"

function App() {
  const [mostrarTarjetaUsuario, setMostrarTarjetaUsuario] = useState(true)

  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/pokemons" element={<PokeApiTable />} />
        <Route path="/demonslayer" element={<Demonslayer />} />
       <Route path="/rickandmorty" element={<RickAndMorty />} />  
      </Routes>

      <hr />
      <h1>Mi primer proyecto con React</h1>
      <p>Este es un proyecto de prueba para aprender React</p>
      <Calculadora />
      <hr />
      <Formulario />
      <Boton />
      <hr />
      <PruebaInteractiva />
      <hr />
      <button onClick={() => setMostrarTarjetaUsuario(!mostrarTarjetaUsuario)}>cambiar</button>

      {mostrarTarjetaUsuario ?
        <>
          <p>Mostrar las tarjetas de usuarios</p>
          <TarjetaUsuario nombre={'carlos'} programa={'ADSO'} />
          <TarjetaUsuario nombre={'maria'} programa={'ADSO'} />
          <TarjetaUsuario nombre={'felipe'} programa={'ADSO'} />
        </>
        :
        <>
          <p>Mostrar las tarjetas de productos</p>
          <TarjetaProducto nombre="rodilleras" precio={60000} categoria="deporte" imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV5ehosa9gTdqaR5L9F74faY2knduZkZwIQK7SAfdacmJQS1b65NWSGbsQ&s=10" />
          <TarjetaProducto nombre="Zapatillas asics" precio={300000} categoria="Calzado" imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUrrv1VJyVIavURwvd5JnsueS_SyBv_zdzlC9PDIUexw&s=10" />
          <TarjetaProducto nombre="balon " precio={350000} categoria="deporte" imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE7wwfTPT3cPke8F5eVJ9M2i1zxYBt0pg7GMRGaBOiug&s=10" />
        </>
      }

      <hr />
      <br />
      <br />
      <Tablas />
      <br />
      <br />
      <Series />

      <br />
      <br />
      <Catalogo />
    </>
  )
}
export default App
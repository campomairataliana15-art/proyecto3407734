import { useState, useEffect } from "react";

function Demonslayer() {
  const BASE_URL = "https://www.demonslayer-api.com/api/v1/";
  const endpoint = "characters?limit=20";
  const [personajes, setPersonajes] = useState([]);

  useEffect(() => {
    async function obtenerPersonajes() {
      try {
        const respuesta = await fetch(`${BASE_URL}${endpoint}`);
        if (!respuesta.ok) {
          throw new Error(`Error en la solicitud: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        console.log("Datos recibidos de la API:", datos);

        // Soporta si la API devuelve el arreglo directo, en .content o en .results
        const lista = Array.isArray(datos)
          ? datos
          : datos.content || datos.results || [];

        setPersonajes(lista);
      } catch (error) {
        console.error("Error al obtener los personajes:", error);
        setPersonajes([]);
      } finally {
        console.log("Petición finalizada");
      }
    }

    obtenerPersonajes();
  }, []);

  return (
    <section>
      <h1>Listado de Personajes de Demon Slayer</h1>
      <p>Aquí encontrarás una lista con todos los personajes disponibles.</p>

      {Array.isArray(personajes) &&
        personajes.map((personaje) => (
          <div key={personaje.id}>
            <p>Identificador: {personaje.id}</p>
            <h3>Nombre: {personaje.name}</h3>
            <p>Raza: {personaje.race}</p>
            <img src={personaje.img} alt={personaje.name} width="120" />
            <hr />
          </div>
        ))}
    </section>
  );
}

export default Demonslayer;
import { useState, useEffect } from "react";

function RickAndMorty() {
  const URL = "https://rickandmortyapi.com/api/character";
  const [personajes, setPersonajes] = useState([]);

  useEffect(() => {
    async function obtenerPersonajes() {
      try {
        const respuesta = await fetch(URL);
        if (!respuesta.ok) {
          throw new Error(`Error en la solicitud: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        setPersonajes(datos.results || []);
      } catch (error) {
        console.error("Error al obtener los personajes:", error);
      }
    }

    obtenerPersonajes();
  }, []);

  return (
    <section>
      <h1>Listado de Personajes de Rick and Morty</h1>
      <p>Aquí encontrarás los personajes obtenidos desde la API.</p>

      {personajes.map((personaje) => (
        <div key={personaje.id}>
          <p>Identificador: {personaje.id}</p>
          <h3>Nombre: {personaje.name}</h3>
          <p>Estado: {personaje.status}</p>
          <p>Especie: {personaje.species}</p>
          <img src={personaje.image} alt={personaje.name} width="120" />
          <hr />
        </div>
      ))}
    </section>
  );
}

export default RickAndMorty;
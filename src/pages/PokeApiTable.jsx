import { useState } from "react";
import { useEffect } from "react";

function PokeApiTable(){
    const BASE_URL = 'https://pokeapi.co/api/v2/';
    const endpoint = 'pokemon?limit=20';
    const [pokemones, setPokemones] = useState([]);


    useEffect(() => {
    async function ObtenerPokemons() {
        
        try {
            const respuesta = await fetch(`${BASE_URL}${endpoint}`)
            if (!respuesta.ok) {
                throw new Error(`Error en la solicitud: ${respuesta.status}`);
            }

            const datos = await respuesta.json();
            setPokemones(datos.results);
        } 
        
        catch (error) {
            console.error("Error al obtener los Pokémon", error);
        }


        finally {
            console.log("estoy finally, tank you");
        }
    }
    

ObtenerPokemons()
})


    return (
        <section>
            <h1>Listado de Pokémon</h1>
            <p>Aqui encontraras una lista con todos los Pokémon disponibles.</p>
        

    {pokemones.map((pokemon) => (
        <div>
            <p>Identificador: {pokemon.id}</p>
            <h3>Nombre: {pokemon.name}</h3>
            <p>URL: {pokemon.url}</p>
            <hr />
        </div>
    ))

}

 </section>
    );

}
export default PokeApiTable
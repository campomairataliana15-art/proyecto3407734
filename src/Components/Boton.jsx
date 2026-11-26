import { useState } from "react"
import "./misestilos.css" 

const Boton = () => {
    const [contador, setContador] = useState(0)
    const [contador2, setContador2] = useState(0)
    const [resultado, setResultado] = useState(0)

    const aumentarContador = () => {
        setContador(contador + 1)
    }
    
    const aumentarContador2 = () => {
        setContador2(contador2 + 1)
    }
    
    const sumarTotal = () => {
        setResultado(contador + contador2)
    }
    
    return(
        <>
            <h1>Componente boton</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, dolor!</p>
            
            <button onClick={aumentarContador} disabled={contador >= 10} className="btn-primary">Contador 1</button>
            <button onClick={aumentarContador2} disabled={contador2 >= 10} className="btn-primary">Contador 2</button>
            <button onClick={sumarTotal} className="btn-primary">Sumar</button>
            
            <h1>Contador</h1>
            <h3>Valor del contador 1: {contador}</h3>
            <h3>Valor del contador 2: {contador2}</h3>
            <h3>Resultado: {resultado}</h3>
        </>
    )
}

export { Boton }
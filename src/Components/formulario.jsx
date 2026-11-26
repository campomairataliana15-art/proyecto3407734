import { useState } from "react"

const Formulario= ()=>{
    const [numero1, setNumero1]= useState('')
    const [numero2, setNumero2]= useState('')
    const[resultado, setResultado]= useState(null)  
    const sumarDosNumeros = () =>{
        //resultado = numero1+ numero2
        setResultado(Number(numero1)+Number(numero2))
    }
    return(
        <>
        <h1>Formulario con React</h1>
        <input type="number" value={numero1} onChange={(evento)=>setNumero1(evento.target.value)} placeholder="Escriba un numero"/>
        
        <br />
        <br />
        <input type="number" value={numero2} onChange={(evento)=>setNumero2(evento.target.value)} placeholder="Escriba un numero" />
        <br />
        <br />
        <button onClick={sumarDosNumeros}>Sumar</button>

        <h5>{numero1}</h5>
        <h5>{numero2}</h5>
        <h2>la suma de los dos numeros es: {resultado}</h2>
        </>
        
    )
}
export { Formulario }
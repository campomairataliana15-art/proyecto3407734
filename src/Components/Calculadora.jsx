import { useState } from "react"
import "./Calculadora.css"

const Calculadora = () => {
    const [pantalla, setPantalla] = useState('0')
    const [numeroAnterior, setNumeroAnterior] = useState(null)
    const [operacion, setOperacion] = useState(null)

    const escribirNumero = (num) => {
        if (pantalla === '0') {
            setPantalla(num)
        } else {
            setPantalla(pantalla + num)
        }
    }

    const guardarOperacion = (op) => {
        setNumeroAnterior(pantalla)
        setOperacion(op)
        setPantalla('0')
    }

    const calcular = () => {
        const num1 = Number(numeroAnterior)
        const num2 = Number(pantalla)

        if (operacion === '+') setPantalla(num1 + num2)
        if (operacion === '-') setPantalla(num1 - num2)
        if (operacion === '*') setPantalla(num1 * num2)
        if (operacion === '/') setPantalla(num1 / num2)

        setNumeroAnterior(null)
        setOperacion(null)
    }

    const limpiar = () => {
        setPantalla('0')
        setNumeroAnterior(null)
        setOperacion(null)
    }

    return (
        <div className="calculadora">
            <div className="pantalla">{pantalla}</div>

            <div className="teclado">
                <button className="btn btn-fn" onClick={limpiar}>AC</button>
                <button className="btn btn-fn" onClick={() => setPantalla(-pantalla)}>+/-</button>
                <button className="btn btn-fn" onClick={() => setPantalla(pantalla / 100)}>%</button>        
                <button className="btn btn-op" onClick={() => guardarOperacion('/')}>/</button>

                <button className="btn btn-num" onClick={() => escribirNumero('1')}>1</button>
                <button className="btn btn-num" onClick={() => escribirNumero('2')}>2</button>
                <button className="btn btn-num" onClick={() => escribirNumero('3')}>3</button>
                <button className="btn btn-op" onClick={() => guardarOperacion('+')}>+</button>

                <button className="btn btn-num" onClick={() => escribirNumero('4')}>4</button>   
                <button className="btn btn-num" onClick={() => escribirNumero('5')}>5</button>
                <button className="btn btn-num" onClick={() => escribirNumero('6')}>6</button>
                <button className="btn btn-op" onClick={() => guardarOperacion('-')}>-</button>

                <button className="btn btn-num" onClick={() => escribirNumero('7')}>7</button>
                <button className="btn btn-num" onClick={() => escribirNumero('8')}>8</button>
                <button className="btn btn-num" onClick={() => escribirNumero('9')}>9</button>
                <button className="btn btn-op" onClick={() => guardarOperacion('*')}>X</button>

                <button className="btn btn-num btn-cero" onClick={() => escribirNumero('0')}>0</button>
                <button className="btn btn-num" onClick={() => escribirNumero('.')}>.</button>
                <button className="btn btn-op" onClick={calcular}>=</button>
            </div>
        </div>
    )
}

export { Calculadora }
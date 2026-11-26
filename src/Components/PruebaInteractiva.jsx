import { useState } from 'react';
import TarjetaUsuario from './TarjetaUsuario';

function FormularioTarjeta() {
    const [nombre, setNombre] = useState('');
    const [programa, setPrograma] = useState('');

    return (
        <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            gap: '20px', 
            marginTop: '40px', 
            fontFamily: 'sans-serif' 
        }}>
            <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                    type="text" 
                    placeholder="Escribe el nombre" 
                    value={nombre} 
                    onChange={(e) => setNombre(e.target.value)} 
                    style={{
                        padding: '10px',
                        border: '1px solid #ccc',
                        borderRadius: '8px',
                        fontSize: '15px',
                        outline: 'none'
                    }}
                />
                <input 
                    type="text" 
                    placeholder="Escribe el programa" 
                    value={programa} 
                    onChange={(e) => setPrograma(e.target.value)} 
                    style={{
                        padding: '10px',
                        border: '1px solid #ccc',
                        borderRadius: '8px',
                        fontSize: '15px',
                        outline: 'none'
                    }}
                />
            </div>

            <TarjetaUsuario nombre={nombre} programa={programa} />
        </div>
    );
}

export default FormularioTarjeta;
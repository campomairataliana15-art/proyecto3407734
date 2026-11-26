function TarjetaUsuario({ nombre, programa }) {
    return (
        <article style={{
            backgroundColor: '#ffffff',
            color: '#1a1a1a',
            padding: '24px',
            borderRadius: '16px',
            width: '320px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
        }}>
            <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
                {nombre || 'Nombre'}
            </h2>
            <p style={{ margin: 0, fontSize: '18px', color: '#4a5568' }}>
                {programa || 'Programa'}
            </p>
            <p style={{ margin: '12px 0 0 0', fontSize: '14px', color: '#718096' }}>
                La información cambia; la estructura se mantiene.
            </p>
        </article>
    );
}

export default TarjetaUsuario;
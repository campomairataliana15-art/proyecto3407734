function TarjetaProducto({ nombre, precio, categoria, imagen }) {
    return (
        <article style={{
            border: '2px solid #18b2bd',
            borderRadius: '10px',
            margin: '10px',
            padding: '15px',
            maxWidth: '220px'
        }}>
            <img 
                src={imagen} 
                alt={nombre} 
                style={{ 
                    width: '100%', 
                    height: '140px', 
                    objectFit: 'cover', 
                    borderRadius: '8px' 
                }} 
            />
            <h2>{nombre}</h2>
            <p>Categoría: {categoria}</p>
            <p>Precio: ${precio}</p>
        </article>
    );
}

export default TarjetaProducto;
import './Catalogo.css';

const Catalogo = () => {
    const productos = [
        { id: 1, nombre: 'Balón de Voleibol Oficial V200W', categoria: 'Balones', precio: '220.000', disponible: true },
        { id: 2, nombre: 'Rodilleras acolchadas profesionales', categoria: 'Protección', precio: '65.000', disponible: true },
        { id: 3, nombre: 'Zapatillas de Voleibol Asics', categoria: 'Calzado', precio: '380.000', disponible: false },
        { id: 4, nombre: 'Red de Voleibol reglamentaria', categoria: 'Equipamiento', precio: '150.000', disponible: true },
        { id: 5, nombre: 'Mangas compresivas para brazos', categoria: 'Accesorios', precio: '45.000', disponible: false }
    ];

    return (
        <div className="contenedor-catalogo">
            <h1>Catálogo de Voleibol</h1>

            {productos.map(producto => (
                <div key={producto.id} className="tarjeta-producto">
                    <div className="info-producto">
                        <h3>{producto.nombre}</h3>
                        <p>{producto.categoria} · ${producto.precio}</p>
                    </div>

                    <div>
                        {producto.disponible ? (
                            <span className="badge-disponible">Disponible</span>
                        ) : (
                            <span className="badge-agotado">Agotado</span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export { Catalogo };
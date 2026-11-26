const Tablas = () => {
    const maquillaje = [
        { id: 1, nombre: "lipstick", precio: 2000 },
        { id: 2, nombre: "Base", precio: 75000 },
        { id: 3, nombre: "lipstick", precio: 2000 },
        { id: 4, nombre: "Corrector", precio: 50000 },
    ]
    return (
        <>
            <h1>Rederizador con MAP</h1>

            {
                maquillaje.map((maquillaje) => (
                    <div>
                        <p>{maquillaje.id}</p>
                        <h3>{maquillaje.nombre}</h3>
                        <p>{maquillaje.precio}</p>
                        <hr />
                    </div>

                ))
            }

        </>
    )
}
export { Tablas }
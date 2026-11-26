import "./Series.css";

const Series = () => {
    const peliculas = [
        { 
            id: 1, 
            nombre: 'Enredados (Rapunzel)', 
            año: 2010, 
            imagen: 'https://static.wikia.nocookie.net/disney/images/7/71/Enredados-cartel.jpg/revision/latest?cb=20110309115722&path-prefix=es' 
        },
        { 
            id: 2, 
            nombre: 'La Bella y la Bestia', 
            año: 1991, 
            imagen: 'https://m.media-amazon.com/images/M/MV5BMzE5MDM1NDktY2I0OC00YWI5LTk2NzUtYjczNDczOWQxYjM0XkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_FMjpg_UX1000_.jpg' 
        },
        { 
            id: 3, 
            nombre: 'Frozen: Una aventura congelada', 
            año: 2013, 
            imagen: 'https://m.media-amazon.com/images/M/MV5BMTQ1MjQwMTE5OF5BMl5BanBnXkFtZTgwNjk3MTcyMDE@._V1_FMjpg_UX1000_.jpg' 
        },
        { 
            id: 4, 
            nombre: 'La Sirenita', 
            año: 1989, 
            imagen: 'https://m.media-amazon.com/images/M/MV5BN2JlZTBhYTEtZDE3OC00NTA3LTk5NTQtNjg5M2RjODllM2M0XkEyXkFqcGdeQXVyNjk1Njg5NTA@._V1_FMjpg_UX1000_.jpg' 
        },
    ];

    return (
        <div className="contenedor">
            <h1>Películas de Princesas</h1>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Imagen</th>
                        <th>Nombre</th>
                        <th>Año</th>
                    </tr>
                </thead>

                <tbody>
                    {peliculas.map(pelicula => (
                        <tr key={pelicula.id}>
                            <td>{pelicula.id}</td>
                            <td>
                                <img src={pelicula.imagen} alt={pelicula.nombre} />
                            </td>
                            <td>{pelicula.nombre}</td>
                            <td>{pelicula.año}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export { Series };
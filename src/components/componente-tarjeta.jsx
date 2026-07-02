export function Tarjeta({ nombre, profesion, imagen, descripcion }) {
    return (
        <article className="card">   
            <h2>Nombre: {nombre}</h2>
            <img src={imagen} alt={nombre} style={{ width: 320, height: 320 }} />
            <h3><strong>Profesión: </strong>{profesion}</h3>
            <p><strong>Descripción: </strong>{descripcion}</p>
        </article>
    );
}


function MatematicasMagicas() {
    const nombre = "Alex";
    const edad = 17;
    const añodenacimiento = 2024 - edad;
    // Elportalmagicodelasllaves{}
    return (
        <div className='tarjeta'>
            <h2>perfil de {nombre}</h2>
            <p>si tienes {edad} años, naciste aproximadamente en {añodenacimiento}</p>
            <p>¿cuantoa es 5 por 5? ¡es{5 * 5}!</p>
        </div>
    )
}

export default MatematicasMagicas
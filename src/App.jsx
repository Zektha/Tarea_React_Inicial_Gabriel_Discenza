import { Tarjeta } from './components/componente-tarjeta.jsx'
import { tarjetas } from './data/mock.js'

function App() {
  return (
    <main>
      <h1>Personajes destacados</h1>
      <section className="cards-grid">
        {tarjetas.map((tarjeta) => (
          <Tarjeta
            key={tarjeta.nombre}
            nombre={tarjeta.nombre}
            profesion={tarjeta.profesion}
            imagen={tarjeta.imagen}
            descripcion={tarjeta.descripcion}
          />
        ))}
      </section>
    </main>
  )
}

export default App

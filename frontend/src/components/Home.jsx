const cards = [
  { title: 'Sencillo', text: 'Un diseño limpio y fácil de entender.' },
  { title: 'Rápido', text: 'Creado con React y Vite.' },
  { title: 'Seguro', text: 'El inicio de sesión llegará pronto.' },
]

const Home = () => {
  return (
    <>
      <section className="intro">
        <h2>Bienvenido a Horizonte</h2>
        <p>Tu nuevo proyecto empieza aquí.</p>
      </section>

      <section className="cards">
        {cards.map((card) => (
          <article className="card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </section>
    </>
  )
}

export default Home

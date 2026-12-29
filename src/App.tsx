import './App.css'

const App = () => (
  <main className="countries">
    <h1>Страны мира</h1>
    <div className="countries__layout">
      <aside className="countries__list">
        <h2>Список стран</h2>
      </aside>
      <section className="countries__details" aria-label="Информация о стране">
        <p>Выберите страну</p>
      </section>
    </div>
  </main>
)

export default App

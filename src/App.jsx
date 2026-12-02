import { useState } from "react"
import { books } from "./data/books"
import { emit } from "./lib/eventBus"

import Header from "./components/Header"
import Footer from "./components/Footer"
import FilterBar from "./components/FilterBar"
import BookGrid from "./components/BookGrid"
import LoanPanel from "./components/LoanPanel"
import ReservationForm from "./components/ReservationForm"
import ActivityPanel from "./components/ActivityPanel"

export default function App() {
  const [activeGenre, setActiveGenre] = useState("Todos")
  const [loans, setLoans] = useState([])
  const [darkMode, setDarkMode] = useState(false)

  // Filtra o catálogo de acordo com a categoria selecionada.
  const filteredBooks = books.filter(book =>
    activeGenre === "Todos" || book.genre === activeGenre
  )

  function changeGenre(genre) {
    setActiveGenre(genre)
    emit(`Categoria escolhida: ${genre}`)
  }

  // Impede empréstimos duplicados e de livros indisponíveis.
  function borrowBook(book) {
    if (!book.available || loans.some(item => item.id === book.id)) {
      return
    }

    setLoans(previous =>
      previous.some(item => item.id === book.id)
        ? previous
        : [...previous, book]
    )

    emit(`Novo livro na estante: ${book.title}`)
  }

  // Atualiza a lista de empréstimos de maneira imutável.
  function returnBook(id) {
    const book = loans.find(item => item.id === id)

    if (!book) return

    setLoans(previous =>
      previous.filter(item => item.id !== id)
    )

    emit(`Livro devolvido: ${book.title}`)
  }

  function reserveBook(email) {
    emit(`Reserva registrada para: ${email}`)
  }

  function toggleTheme() {
    setDarkMode(previous => !previous)
  }

  const availableCount = books.filter(book =>
    book.available && !loans.some(item => item.id === book.id)
  ).length

  return (
    <div className={darkMode ? "dark" : ""}>

      <div className="min-h-screen bg-rose-50 text-pink-950 dark:bg-[#210c19] dark:text-pink-100 transition-colors">

        <Header
          loanCount={loans.length}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pink-600 via-rose-500 to-fuchsia-700 dark:from-pink-950 dark:via-pink-900 dark:to-fuchsia-950 text-white p-6 sm:p-10 shadow-xl">

            <p className="text-sm font-semibold tracking-widest text-pink-100">
              🌸 UM UNIVERSO DE HISTÓRIAS
            </p>

            <h2 className="text-3xl sm:text-5xl font-bold mt-4">
              Cada livro, uma nova descoberta.
            </h2>

            <p className="mt-4 text-pink-100 max-w-xl">
              Encontre sua próxima leitura, descubra novos mundos
              e transforme seu tempo livre em momentos especiais.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">

              <div className="bg-white/20 rounded-2xl p-5">
                <span className="text-3xl">📚</span>
                <p className="text-3xl font-bold mt-2">
                  {books.length}
                </p>
                <p className="text-sm">Livros no catálogo</p>
              </div>

              <div className="bg-white/20 rounded-2xl p-5">
                <span className="text-3xl">🌷</span>
                <p className="text-3xl font-bold mt-2">
                  {availableCount}
                </p>
                <p className="text-sm">Livros disponíveis</p>
              </div>

              <div className="bg-white/20 rounded-2xl p-5">
                <span className="text-3xl">🎀</span>
                <p className="text-3xl font-bold mt-2">
                  {loans.length}
                </p>
                <p className="text-sm">Meus empréstimos</p>
              </div>

            </div>

          </section>

          <FilterBar
            activeGenre={activeGenre}
            onGenreChange={changeGenre}
          />

          <BookGrid
            books={filteredBooks}
            loans={loans}
            onLoan={borrowBook}
          />

          <LoanPanel
            loans={loans}
            onReturn={returnBook}
          />

          <ReservationForm onReserve={reserveBook} />

          <ActivityPanel />

        </main>

        <Footer />

      </div>

    </div>
  )
}
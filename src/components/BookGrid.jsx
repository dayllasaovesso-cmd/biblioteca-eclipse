import BookCard from "./BookCard"

export default function BookGrid({ books, loans, onLoan }) {
  return (
    <section className="mt-8">

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-pink-900 dark:text-pink-100">
          🌷 Nossa coleção literária
        </h2>

        <p className="text-sm text-pink-700 dark:text-pink-300 mt-1">
          {books.length} livros encontrados
        </p>
      </div>

      {books.length === 0 ? (
        <p className="text-center py-10">
          Nenhum livro encontrado nesta categoria.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {books.map(book => (
            <BookCard
              key={book.id}
              book={book}
              borrowed={loans.some(item => item.id === book.id)}
              onLoan={onLoan}
            />
          ))}

        </div>
      )}

    </section>
  )
}
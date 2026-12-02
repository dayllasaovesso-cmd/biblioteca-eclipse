import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function BookCard({ book, borrowed, onLoan }) {
  const { title, author, genre, pages, available, icon } = book

  const canBorrow = available && !borrowed

  return (
    <Card className="group overflow-hidden border-pink-200 bg-white dark:bg-pink-950 dark:border-pink-800 shadow-sm hover:shadow-xl transition-all">

      <div className="h-44 bg-gradient-to-br from-pink-200 via-rose-100 to-fuchsia-200 dark:from-pink-900 dark:to-fuchsia-950 flex items-center justify-center">

        <span className="text-7xl group-hover:scale-110 transition-transform">
          {icon}
        </span>

      </div>

      <CardContent className="p-5 space-y-3">

        <span className="inline-block bg-pink-100 dark:bg-pink-800 text-pink-800 dark:text-pink-100 rounded-full px-3 py-1 text-xs font-semibold">
          {genre}
        </span>

        <h2 className="text-xl font-bold text-pink-950 dark:text-pink-100">
          {title}
        </h2>

        <p className="text-sm text-slate-600 dark:text-pink-200">
          {author}
        </p>

        <p className="text-sm text-slate-500 dark:text-pink-300">
          📖 {pages} páginas
        </p>

        <p className={`text-sm font-semibold ${
          canBorrow
            ? "text-green-700 dark:text-green-300"
            : "text-red-700 dark:text-red-300"
        }`}>
          {borrowed
            ? "● Emprestado"
            : available
              ? "● Disponível"
              : "● Indisponível"}
        </p>

        <Button
          disabled={!canBorrow}
          onClick={() => onLoan(book)}
          className="w-full bg-pink-600 text-white hover:bg-pink-700 focus-visible:ring-pink-400"
        >
          {borrowed ? "Na sua estante" : "Solicitar empréstimo"}
        </Button>

      </CardContent>
    </Card>
  )
}
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function LoanPanel({ loans, onReturn }) {
  return (
    <Card className="mt-10 bg-pink-50 dark:bg-pink-950 border-pink-200 dark:border-pink-800">

      <CardContent className="p-6">

        <h2 className="text-2xl font-bold text-pink-900 dark:text-pink-100">
          🎀 Meu cantinho de leitura
        </h2>

        <p className="text-sm text-pink-700 dark:text-pink-300 mt-2 mb-5">
          Acompanhe seus livros emprestados.
        </p>

        {loans.length === 0 ? (
          <div className="text-center py-8 rounded-xl bg-pink-100 dark:bg-pink-900">

            <span className="text-5xl">📚</span>

            <p className="mt-3 text-pink-800 dark:text-pink-100">
              Sua estante ainda está vazia.
            </p>

            <p className="text-sm text-pink-700 dark:text-pink-200">
              Escolha um livro e comece sua aventura!
            </p>

          </div>
        ) : (
          <div className="space-y-3">

            {loans.map(book => (
              <div
                key={book.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white dark:bg-pink-900 rounded-xl border border-pink-200 dark:border-pink-800"
              >

                <div className="flex items-center gap-4">

                  <span className="text-4xl">
                    {book.icon}
                  </span>

                  <div>
                    <h3 className="font-bold text-pink-900 dark:text-pink-100">
                      {book.title}
                    </h3>

                    <p className="text-sm text-pink-700 dark:text-pink-200">
                      {book.author}
                    </p>
                  </div>

                </div>

                <Button
                  onClick={() => onReturn(book.id)}
                  className="bg-pink-600 text-white hover:bg-pink-700 focus-visible:ring-pink-400"
                >
                  Devolver livro
                </Button>

              </div>
            ))}

          </div>
        )}

      </CardContent>

    </Card>
  )
}
import { genres } from "../data/books"
import { Button } from "@/components/ui/button"

export default function FilterBar({ activeGenre, onGenreChange }) {
  return (
    <section className="mt-8 p-5 rounded-2xl bg-white dark:bg-pink-950 border border-pink-200 dark:border-pink-800">

      <h2 className="text-xl font-bold text-pink-900 dark:text-pink-100 mb-2">
        🌸 Explore novos mundos
      </h2>

      <p className="text-sm text-pink-700 dark:text-pink-300 mb-4">
        Escolha uma categoria para encontrar sua próxima leitura.
      </p>

      <div className="flex flex-wrap gap-2">

        {genres.map(genre => (
          <Button
            key={genre}
            aria-pressed={activeGenre === genre}
            onClick={() => onGenreChange(genre)}
            className={`rounded-full focus-visible:ring-pink-400 ${
              activeGenre === genre
                ? "bg-pink-700 text-white hover:bg-pink-800"
                : "bg-pink-100 text-pink-900 hover:bg-pink-200 dark:bg-pink-900 dark:text-pink-100"
            }`}
          >
            {genre}
          </Button>
        ))}

      </div>

    </section>
  )
}
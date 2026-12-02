import { Button } from "@/components/ui/button"

export default function Header({ loanCount, darkMode, toggleTheme }) {
  return (
    <header className="bg-pink-800 dark:bg-pink-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-5 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">
            🌸 Biblioteca Eclipse
          </h1>

          <p className="hidden sm:block text-pink-200 text-sm">
            Seu cantinho de histórias e descobertas
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="bg-pink-700 dark:bg-pink-900 rounded-full px-4 py-2 text-sm">
            {`Empréstimos (${loanCount})`}
          </span>

          <Button
            onClick={toggleTheme}
            aria-pressed={darkMode}
            className="bg-pink-100 text-pink-900 hover:bg-pink-200 focus-visible:ring-pink-400"
          >
            {darkMode ? "☀️ Claro" : "🌙 Escuro"}
          </Button>
        </div>

      </div>
    </header>
  )
}
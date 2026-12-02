export default function Footer() {
  return (
    <footer className="bg-pink-900 dark:bg-pink-950 text-pink-100 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between gap-6">

        <div>
          <h2 className="text-xl font-bold">
            🌷 Biblioteca Eclipse
          </h2>

          <p className="text-sm mt-2">
            Transformando páginas em novas experiências.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">
            Atendimento digital
          </h3>

          <p className="text-sm mt-2">
            Segunda a sexta, das 8h às 18h.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">
            Projeto acadêmico
          </h3>

          <p className="text-sm mt-2">
            IFMS • PTAC2 • 2026
          </p>
        </div>

      </div>

      <div className="border-t border-pink-700 py-4 text-center text-sm">
        © 2026 Biblioteca Eclipse — Feito para leitores.
      </div>
    </footer>
  )
}
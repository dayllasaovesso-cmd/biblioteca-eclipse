import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

export default function ReservationForm({ onReserve }) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  function handleSubmit(event) {
    event.preventDefault()

    const cleanEmail = email.trim()

    setError("")
    setSuccess("")

    // Verifica se o endereço de e-mail possui um formato válido.
    if (!cleanEmail) {
      setError("Digite seu e-mail para continuar.")
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Informe um e-mail válido.")
      return
    }

    onReserve(cleanEmail)
    setSuccess("Sua solicitação de reserva foi registrada!")
    setEmail("")
  }

  return (
    <Card className="mt-8 bg-pink-100 dark:bg-pink-950 border-pink-200 dark:border-pink-800">

      <CardContent className="p-6">

        <h2 className="text-2xl font-bold text-pink-900 dark:text-pink-100">
          💌 Espaço de reservas
        </h2>

        <p className="text-sm text-pink-700 dark:text-pink-300 mt-2 mb-5">
          Informe seu e-mail para solicitar uma reserva.
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">

          <label htmlFor="email" className="font-semibold text-pink-900 dark:text-pink-100">
            Seu e-mail
          </label>

          <Input
            id="email"
            type="email"
            value={email}
            onChange={event => setEmail(event.target.value)}
            placeholder="exemplo@email.com"
            aria-invalid={Boolean(error)}
            className="mt-2 bg-white dark:bg-pink-900 dark:text-white border-pink-300 focus-visible:ring-pink-500"
          />

          {error && (
            <p role="alert" className="text-red-700 dark:text-red-300 text-sm">
              {error}
            </p>
          )}

          {success && (
            <p role="status" className="text-green-700 dark:text-green-300 text-sm">
              {success}
            </p>
          )}

          <Button
            type="submit"
            className="w-full sm:w-auto bg-pink-700 text-white hover:bg-pink-800 focus-visible:ring-pink-400"
          >
            Confirmar reserva
          </Button>

        </form>

      </CardContent>

    </Card>
  )
}
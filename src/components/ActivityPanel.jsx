import { useEffect, useState } from "react"
import { subscribe } from "../lib/eventBus"
import { Card, CardContent } from "@/components/ui/card"

export default function ActivityPanel() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    const unsubscribe = subscribe(message => {

      // Mantém somente as cinco atividades mais recentes.
      setActivities(previous => [
        message,
        ...previous
      ].slice(0, 5))

    })

    return unsubscribe
  }, [])

  return (
    <Card className="mt-8 bg-white dark:bg-pink-950 border-pink-200 dark:border-pink-800">

      <CardContent className="p-6">

        <h2 className="text-2xl font-bold text-pink-900 dark:text-pink-100">
          ✨ Diário de atividades
        </h2>

        <p className="text-sm text-pink-700 dark:text-pink-300 mt-2 mb-5">
          Acompanhe as últimas movimentações da biblioteca.
        </p>

        <div aria-live="polite">

          {activities.length === 0 ? (
            <p className="bg-pink-50 dark:bg-pink-900 rounded-xl p-5 text-center text-pink-700 dark:text-pink-200">
              Nenhuma atividade registrada até o momento.
            </p>
          ) : (
            <ul className="space-y-3">

              {activities.map((activity, index) => (
                <li
                  key={index}
                  className="border-l-4 border-pink-500 bg-pink-50 dark:bg-pink-900 rounded-r-lg p-4 text-sm text-pink-900 dark:text-pink-100"
                >
                  🌸 {activity}
                </li>
              ))}

            </ul>
          )}

        </div>

      </CardContent>

    </Card>
  )
}
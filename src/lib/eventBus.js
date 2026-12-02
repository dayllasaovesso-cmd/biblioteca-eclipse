const listeners = new Set()

/**
 * Inscreve uma função para receber eventos.
 * @param {Function} listener
 * @returns {Function} Função de cancelamento.
 */
export function subscribe(listener) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

/**
 * Envia uma mensagem aos observadores inscritos.
 * @param {string} message
 */
export function emit(message) {
  listeners.forEach(listener => {
    listener(message)
  })
}
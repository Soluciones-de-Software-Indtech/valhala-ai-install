// Valhala AI: la pantalla nueva (portal) es la única interfaz. Sin esto, el botón
// "Switch back to classic" deja al usuario en la interfaz clásica de Nous sin camino de regreso.
// Las pruebas heredadas de Nous siguen ejercitando el código clásico (que se queda en el árbol para
// fusionar upstream sin conflictos); shell-lock.test.ts prueba el candado tal como corre en la app.
export const CLASSIC_SHELL_ALLOWED: boolean = import.meta.env.MODE === 'test'

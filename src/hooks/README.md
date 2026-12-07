# `hooks` — Hooks personalizados

## ¿Qué es un hook?

Un **hook** es una función especial de React que te permite usar
"superpoderes" como el **estado** (datos que cambian) o los **efectos**
(acciones al cargar la página).

React ya trae hooks listos para usar y este proyecto usa React 19, que incluye:

| Hook de React   | Para qué sirve                                          |
| --------------- | ------------------------------------------------------- |
| `useState`      | Guardar un valor que cambia (contador, texto, abierto…). |
| `useEffect`     | Ejecutar código cuando algo cambia o al cargar.         |
| `useRef`        | Guardar una referencia que no provoca redibujos.        |
| `useContext`    | Compartir datos entre muchos componentes.               |

## ¿Qué es un "hook personalizado" (custom hook)?

Es una **función propia** que empieza con la palabra **`use`** y que agrupa
lógica reutilizable. Se usa cuando varias partes de la app repiten la misma
lógica (por ejemplo: detectar si el menú está abierto, o leer el ancho de
pantalla).

Un hook personalizado **no devuelve HTML**, devuelve **datos y funciones** para
que un componente las use.

## ¿Qué va en esta carpeta?

Archivos como `useMenu.js`, `useMediaQuery.js`, `useLocalStorage.js`. Cada uno
contiene un hook personalizado.

## Ejemplo: un hook `useToggle`

```jsx
import { useState } from 'react'

function useToggle(valorInicial = false) {
  const [activo, setActivo] = useState(valorInicial)

  function alternar() {
    setActivo((anterior) => !anterior)
  }

  return { activo, alternar }
}

export default useToggle
```

### Cómo se usa en un componente

```jsx
import useToggle from '../hooks/useToggle'

function Menu() {
  const { activo, alternar } = useToggle()

  return (
    <div>
      <button onClick={alternar}>
        {activo ? 'Cerrar' : 'Abrir'} menú
      </button>
      {activo && <p>Contenido del menú</p>}
    </div>
  )
}
```

## Reglas de los hooks (¡muy importantes!)

1. Los hooks **solo** se llaman dentro de componentes o de otros hooks, nunca en
   una función normal ni dentro de un `if`/bucle.
2. Los nombres de los hooks personalizados **deben empezar con `use`**
   (`useMenu`, no `menu`).
3. Se llaman siempre **en el mismo orden** en cada render. No los pongas dentro
   de condiciones.

## ¿Cuándo crear un hook personalizado?

Cuando notes que **la misma lógica** (useState + useEffect + funciones) se repite
en dos o más componentes. En ese momento la sacas a esta carpeta para no
duplicarla.

## Consejos para principiantes

1. Un archivo por hook y mismo nombre: `useToggle.js` → `useToggle`.
2. Devuelve un **objeto** (`{ activo, alternar }`) si quieres nombres claros, o un
   **array** (`[valor, setValor]`) si es algo simple.
3. Los hooks guardan **lógica**, no estilos ni datos del CV (esos van en `data/`).

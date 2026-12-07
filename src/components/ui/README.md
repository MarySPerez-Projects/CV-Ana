# `components/ui` — Componentes reutilizables pequeños

## ¿Qué es esta carpeta?

Guarda las **piezas pequeñas de interfaz** que se repiten en varias partes de la
app: botones, tarjetas, etiquetas, campos de texto, etc.

`ui` viene de *user interface* (interfaz de usuario). La idea es tener piezas
**genéricas** y **reutilizables**, fáciles de usar en cualquier sección.

## ¿Qué componentes van aquí?

| Componente | Qué hace                                                    |
| ---------- | ----------------------------------------------------------- |
| `Button`   | Botón con estilos y variantes (primario, secundario…).      |
| `Card`     | Tarjeta con borde, sombra y padding para mostrar contenido. |
| `Badge`    | Etiqueta pequeña (ej: "Presente", "Remoto").                |
| `Input`    | Campo de texto con su etiqueta.                             |

## Ejemplo: un `Button` con props

Las **props** son datos que un componente recibe desde fuera, como los
"parámetros" de una función.

```jsx
function Button({ children, onClick, variant = 'primary' }) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
```

### Cómo se usa

```jsx
import Button from './Button'

function Contacto() {
  return (
    <Button variant="secondary" onClick={() => alert('Hola')}>
      Enviar mensaje
    </Button>
  )
}
```

En el ejemplo:

- `children` es lo que va **entre** las etiquetas: `Enviar mensaje`.
- `variant` cambia el estilo (tiene un valor por defecto: `"primary"`).
- `onClick` es la función que se ejecuta al hacer clic.

## Ejemplo: una `Card`

```jsx
function Card({ children }) {
  return <div className="card">{children}</div>
}

export default Card
```

## ¿Por qué crear componentes `ui`?

Porque así **no repites** estilos ni código. Si mañana cambias el diseño del
botón, lo cambias en un solo lugar y se actualiza en toda la app. Esto se llama
**reutilización**.

## Consejos para principiantes

1. Mantén estos componentes **genéricos**: no les pongas texto de una sección
   concreta. Recibe el contenido por `children` o por props.
2. Usa **PascalCase** para los archivos y el nombre del componente.
3. Define **valores por defecto** en las props cuando tenga sentido
   (ej: `variant = 'primary'`).
4. Una pieza `ui` no debería saber de qué trata la app (no debería saber de
   "experiencia laboral"); solo se encarga de verse bien y ser reutilizable.

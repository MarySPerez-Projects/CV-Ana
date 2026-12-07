# `components` — Componentes de React

## ¿Qué es un componente?

Un **componente** es una pieza de la interfaz que se puede reutilizar. En vez de
escribir toda la página en un solo archivo, la dividimos en partes pequeñas:
un encabezado, una tarjeta, un botón, etc.

Cada componente es un **archivo `.jsx`** que devuelve una parte de la pantalla.
Piensa en los componentes como **piezas de LEGO**: cada una hace una cosa bien y
las puedes combinar para armar la página completa.

## ¿Qué va en esta carpeta?

Todos los componentes de la aplicación, organizados por tipo:

| Carpeta      | Contiene                                                       |
| ------------ | ------------------------------------------------------------- |
| `layout/`    | Piezas que arman la estructura de la página (Header, Footer…). |
| `ui/`        | Piezas pequeñas y reutilizables (Button, Card, Badge…).        |

## Estructura de un componente (lo más simple posible)

```jsx
function Boton() {
  return <button>Haz clic</button>
}

export default Boton
```

1. `function Boton() { ... }` — se define como una función normal.
2. `return (...)` — devuelve lo que se va a mostrar (parece HTML, se llama JSX).
3. `export default` — permite que otros archivos usen este componente.

## Cómo usar un componente dentro de otro

```jsx
import Boton from './ui/Boton'

function App() {
  return (
    <div>
      <h1>Bienvenida</h1>
      <Boton />
    </div>
  )
}
```

> Los componentes **siempre** se usan con mayúscula inicial (`<Boton />`) para
> que React sepa que es un componente y no una etiqueta HTML.

## ¿Cómo decidir si algo debe ser un componente?

Si una parte de la pantalla:

- se repite varias veces, o
- es lo bastante grande como para tener su propio archivo,

entonces conviene convertirla en un componente.

## Reglas para principiantes

1. **Un componente por archivo** y con el mismo nombre: `Header.jsx` → `Header`.
2. Usa **PascalCase** para los nombres: `MiComponente.jsx`.
3. El componente debe devolver **un solo elemento** padre (envuélvelo en un
   `<div>` o en un fragmento `<>...</>`).
4. Mantén los componentes simples. Si un componente crece mucho, divídelo.
5. No escribas lógica de datos aquí sin necesidad; los datos van en `data/` y la
   lógica reutilizable en `hooks/`.

## Relación con las otras carpetas

```
components/  →  se ve en pantalla
data/        →  guarda la información (ej: experiencia.json)
hooks/       →  guarda lógica reutilizable
assets/      →  guarda imágenes e íconos
```

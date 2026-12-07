# `components/layout` — Componentes de estructura

## ¿Qué es esta carpeta?

Guarda los componentes que forman la **estructura de la página**: las partes que
se repiten en casi todas las vistas y que organizan el resto del contenido.

Son como el **esqueleto** de la página. El contenido cambia, pero el esqueleto se
mantiene.

## ¿Qué componentes van aquí?

Ejemplos típicos de "layout" (estructura):

| Componente  | Qué hace                                                      |
| ----------- | ------------------------------------------------------------- |
| `Header`    | Barra superior con el nombre, menú de navegación y enlaces.   |
| `Footer`    | Pie de página con contacto y redes sociales.                  |
| `Sidebar`   | Menú lateral de navegación.                                   |
| `Container` | Envuelve el contenido y le da márgenes/ancho central.         |

## Ejemplo: un `Header`

```jsx
function Header() {
  return (
    <header>
      <h1>Ana — Currículum</h1>
      <nav>
        <a href="#experiencia">Experiencia</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  )
}

export default Header
```

## Cómo se usa dentro de `App.jsx`

```jsx
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        {/* Aquí va el contenido de las secciones */}
      </main>
      <Footer />
    </>
  )
}
```

## ¿Layout o `ui`? ¿Dónde va cada cosa?

- **`layout/`**: piezas grandes que **arman la página** (Header, Footer, Sidebar).
  Normalmente aparecen una sola vez por pantalla.
- **`ui/`**: piezas pequeñas y **reutilizables** (Button, Card, Badge). Pueden
  aparecer muchas veces.

Regla rápida:

> Si es "el marco" de la página → `layout/`.
> Si es "una pieza que repito" → `ui/`.

## Consejos para principiantes

1. Un archivo por componente y en PascalCase: `Header.jsx`.
2. Usa etiquetas semánticas de HTML: `<header>`, `<nav>`, `<main>`, `<footer>`.
3. No pongas aquí la lógica de datos; el `layout` solo organiza y muestra.

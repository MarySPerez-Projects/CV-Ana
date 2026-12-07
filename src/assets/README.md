# `assets` — Recursos estáticos

## ¿Qué es esta carpeta?

Aquí guardamos los **archivos que no son código**: imágenes, íconos, fuentes,
videos cortos, etc. Todo lo que se "ve" pero no se "programa".

Piensa en `assets` como la **caja de materiales** del proyecto. El código
(componentes) toma esos materiales y los muestra en pantalla.

## ¿Qué va aquí?

- Imágenes (`.png`, `.jpg`, `.webp`, `.svg`)
- Íconos (dentro de `icons/`)
- Fotografías del CV (dentro de `img/`)
- Fuentes tipográficas (`.woff`, `.woff2`)

## Subcarpetas

| Carpeta   | Para qué sirve                                   |
| --------- | ------------------------------------------------ |
| `icons/`  | Íconos pequeños (redes, flechas, menús).         |
| `img/`    | Fotografías e imágenes grandes del currículum.   |

## ¿Cómo se usa una imagen en React?

En Vite (la herramienta que compila este proyecto) se **importa** la imagen y
luego se usa en el `src` de una etiqueta `<img>`:

```jsx
import heroImg from '../assets/img/hero.png'

function Hero() {
  return <img src={heroImg} alt="Foto de Ana" />
}
```

> **Regla de oro:** nunca escribas rutas "a mano" como `"../assets/img/foto.png"`
> dentro de un componente. Impórtala con `import`. Así Vite optimiza y renombra
> el archivo correctamente al compilar.

## Diferencia con la carpeta `public/`

- `src/assets/`: los archivos pasan por el proceso de Vite (se optimizan y se
  les cambia el nombre). Se usan con `import`.
- `public/`: los archivos se copian tal cual. Se usan con rutas absolutas
  (por ejemplo `/icons.svg`).

## Consejos para principiantes

1. Usa nombres claros y en minúsculas: `header-logo.png`, no `Captura 2024.PNG`.
2. Evita espacios y acentos en los nombres de archivo.
3. Antes de agregar una imagen pesada, intenta comprimirla o usar `.webp`.
4. Siempre agrega el atributo `alt` en las imágenes (texto que describe la
   imagen para accesibilidad).

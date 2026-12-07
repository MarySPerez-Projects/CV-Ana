# `assets/img` — Imágenes y fotografías

## ¿Qué es esta carpeta?

Aquí guardamos las **imágenes grandes**: la fotografía del CV, ilustraciones,
fondos, capturas de proyectos, etc.

Es parecida a `assets/icons`, pero pensada para archivos más grandes y con
fotografías reales en lugar de íconos.

## ¿Qué va aquí?

- Foto de perfil / foto del currículum.
- Imágenes de portada o fondos.
- Capturas de proyectos o trabajos.

## ¿Cómo se usa una imagen de esta carpeta?

Se importa y se coloca en el `src` de una etiqueta `<img>`:

```jsx
import fotoPerfil from '../assets/img/foto-perfil.jpg'

function Perfil() {
  return (
    <img
      src={fotoPerfil}
      alt="Foto de perfil de Ana"
      width={180}
      height={180}
    />
  )
}
```

## Buenas prácticas

1. **Comprime las imágenes** antes de subirlas. Una foto de 5 MB hace lenta la
   página. Busca herramientas online de "comprimir imagen".
2. Prefiere el formato **`.webp`** cuando puedas: pesa menos que `.jpg`/`.png`.
3. Usa nombres descriptivos en minúsculas: `foto-perfil.jpg`.
4. Siempre completa el `alt` (descripción de la imagen).
5. Si la imagen decora y no aporta información, `alt=""` es válido.

## Ejemplo de estructura sugerida

```
img/
├── foto-perfil.jpg
├── portada-cv.webp
└── proyectos/
    ├── proyecto-1.png
    └── proyecto-2.png
```

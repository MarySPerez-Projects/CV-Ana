# `assets/icons` — Íconos

## ¿Qué es esta carpeta?

Guarda los **íconos** que usa la interfaz: íconos de redes sociales, flechas,
menús, etc.

Un ícono suele ser un archivo `.svg`: es un formato de imagen vectorial que se
puede agrandar sin perder calidad y que, además, se puede pintar con CSS.

## ¿Qué va aquí?

- Archivos `.svg` de íconos propios del proyecto.
- Íconos descargados de una librería que necesitemos guardar.

## Dos formas de usar íconos

### 1. Íconos importados como imagen

```jsx
import githubIcon from '../assets/icons/github.svg'

function RedSocial() {
  return <img src={githubIcon} alt="GitHub" width={24} height={24} />
}
```

### 2. Íconos de una librería (recomendado)

Este proyecto ya tiene instalada la librería **`lucide-react`**, que trae cientos
de íconos listos para usar como componentes de React. No hay que descargar nada:

```jsx
import { Mail, Github, Linkedin } from 'lucide-react'

function Contacto() {
  return (
    <div>
      <Mail size={20} />
      <Github size={20} />
      <Linkedin size={20} />
    </div>
  )
}
```

> Si usas `lucide-react`, **no necesitas guardar esos íconos aquí**. Solo guarda
> en esta carpeta los íconos que sean propios (un logo de la marca, un ícono
> personalizado, etc.).

## Consejos para principiantes

1. Nombra los archivos según lo que representan: `mail.svg`, `arrow-left.svg`.
2. Usa `alt` o un texto accesible cuando el ícono transmite información.
3. Si el ícono es solo decorativo, puedes dejarlo con `alt=""` o
   `aria-hidden="true"`.

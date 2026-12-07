# `data` — Datos de la aplicación

## ¿Qué es esta carpeta?

Aquí guardamos la **información** que muestra la aplicación, separada del código
que la dibuja en pantalla.

La idea es sencilla pero poderosa: **el contenido va por un lado y el diseño por
otro**. Si mañana cambias un trabajo de tu currículum, solo editas el archivo de
datos, sin tocar el código de los componentes.

## ¿Qué archivos hay?

### `experience.json`

Contiene la lista de **experiencias laborales**. Es un archivo JSON: un formato
de texto muy usado para guardar datos de forma ordenada.

Cada experiencia tiene campos como:

| Campo          | Significado                                              |
| -------------- | -------------------------------------------------------- |
| `id`           | Identificador único de la experiencia (`exp-1`, `exp-2`). |
| `role`         | Cargo o puesto (ej: "Community Manager").                |
| `company`      | Empresa donde trabajó.                                   |
| `startDate`    | Fecha de inicio (`{ month, year }`).                     |
| `endDate`      | Fecha de fin (`{ month, year, isPresent }`).             |
| `modality`     | Modalidad y lugar (ej: "Remoto", "Presencial, …").       |
| `details`      | Lista de tareas realizadas.                              |
| `improvements` | Lista de mejoras o logros.                               |
| `tools`        | Herramientas utilizadas.                                 |

> `isPresent: true` significa que ese trabajo **sigue activo** (no tiene fecha
> de fin real).

## ¿Cómo se usa el JSON en un componente?

Se **importa** el archivo y se **recorre** con `.map()` para mostrar cada
experiencia:

```jsx
import experiences from '../data/experience.json'
import ExperienceCard from '../components/ui/ExperienceCard'

function ExperienceList() {
  return (
    <section>
      {experiences.map((exp) => (
        <ExperienceCard key={exp.id} experiencia={exp} />
      ))}
    </section>
  )
}
```

- `import ... from '...json'` carga los datos.
- `.map(...)` recorre la lista y crea un componente por cada experiencia.
- `key={exp.id}` es **obligatorio** cuando haces listas: ayuda a React a
  identificar cada elemento. Debe ser único.

## ¿Por qué separar los datos del código?

1. **Más fácil de editar** para quien no programa: solo modifica el JSON.
2. **Componentes más limpios**: no se llenan de texto "duro".
3. **Reutilizable**: los mismos datos se pueden mostrar de varias formas.

## Consejos para principiantes

1. JSON **no admite comentarios** y usa **comillas dobles** en las claves y los
   textos. Un error de coma o comilla rompe todo el archivo.
2. Verifica que el JSON sea válido (puedes pegar el contenido en un
   "JSON validator" online).
3. Mantén los `id` únicos para cada elemento.
4. No pongas fechas "a mano" como texto libre si puedes separarlas en campos
   (`month`, `year`): así después cuesta menos darles formato.

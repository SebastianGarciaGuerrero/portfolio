# Portfolio — Sebastián García

Sitio personal de Sebastián García, Técnico Superior en Informática y desarrollador full stack (Python, FastAPI, React) con foco en agentes de IA y automatización. Valparaíso, Chile. Presenta sobre mí, skills, IA & agentes, experiencia, proyectos y un formulario de contacto.

**Live:** https://sebastiangarcia.cl

## Stack

- **Next.js 16** (App Router) + **React 18**
- **Tailwind CSS** para estilos
- **Framer Motion** para animaciones
- **EmailJS** para el formulario de contacto
- **lucide-react** / **react-icons** para iconografía

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
```

Otros scripts:

```bash
npm run build    # build de producción
npm run start    # servir el build
npm run lint     # ESLint
```

## Configuración

Para que los metadatos (OpenGraph / Twitter cards al compartir) apunten al dominio correcto, definir en el entorno de despliegue:

```
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

Si no se define, usa un valor por defecto en `app/layout.js`.

## Estructura

```
app/
  layout.js              # metadata global (SEO, OpenGraph, favicon)
  page.js                # orden de las secciones + fondo decorativo
  globals.css            # estilos base, grilla de fondo, scrollbar
  data/                  # TODO el contenido editable vive aquí
    site.js              #   enlaces, email, CV, navegación
    skills.js            #   skills por área, educación, certificados
    ai.js                #   sección IA & Agentes + métricas
    experience.js        #   experiencia laboral
    projects.js          #   proyectos y filtros
  components/
    layout/              # Navbar, NavLink, MenuOverlay, Footer
    sections/            # Hero, About, AI, Experience, Projects, Contact
    ui/                  # ProjectCard, ProjectTag, TabButton, SectionHeading, icons
public/image/
  profile/               # fotos de perfil
  projects/              # capturas de proyectos (nombre = id del proyecto)
```

Para agregar un proyecto: suma un objeto en `app/data/projects.js` y su captura en `public/image/projects/`. Si no hay captura, usa `image: null` e `icon` para una portada con ícono.

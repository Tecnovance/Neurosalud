<div align="center">

# NeuroSalud — Landing Page

**Landing page para un centro de neurocirugía y columna.**
Proyecto demo de portafolio construido con React 18, Vite y CSS plano.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![CSS](https://img.shields.io/badge/CSS-plano-1572B6?logo=css3&logoColor=white)](#stack)
[![Licencia](https://img.shields.io/badge/Licencia-MIT-green.svg)](#licencia)

<img src="docs/preview.png" alt="Vista previa de la landing NeuroSalud: barra de contacto, navegación, hero con formulario de reserva y barra de estadísticas" width="100%">

</div>

---

## Tabla de contenido

- [Sobre el proyecto](#sobre-el-proyecto)
- [Características](#características)
- [Stack](#stack)
- [Inicio rápido](#inicio-rápido)
- [Scripts disponibles](#scripts-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Personalización](#personalización)
- [Despliegue](#despliegue)
- [Aviso de contenido](#aviso-de-contenido)
- [Licencia](#licencia)

---

## Sobre el proyecto

NeuroSalud es una landing page de una sola pantalla pensada para un consultorio médico
especializado: presenta la propuesta de valor, las especialidades quirúrgicas, el perfil
del especialista, las sedes de atención y un formulario de solicitud de cita.

El objetivo del proyecto es demostrar la construcción de una landing de conversión
**orientada al sector salud**: jerarquía visual clara, CTA persistente hacia el agendamiento,
prueba social y datos de contacto siempre accesibles.

> [!NOTE]
> Es una **demo de portafolio**. La marca, el profesional, los testimonios y los datos de
> contacto son ficticios, y ningún formulario o enlace envía información a servicios reales.

---

## Características

| | |
|---|---|
| **Arquitectura por secciones** | 13 componentes independientes con su CSS co-localizado, compuestos desde `App.jsx`. |
| **Contenido centralizado** | Textos, contacto, especialidades, testimonios y sedes viven en un único archivo de datos. |
| **Diseño responsive** | Layout fluido de móvil a escritorio, con menú lateral (drawer) en pantallas pequeñas. |
| **Animaciones al scroll** | Revelado progresivo de secciones mediante `IntersectionObserver`. |
| **Contadores animados** | Métricas que cuentan de 0 al valor final con easing cúbico al entrar en viewport. |
| **Accesibilidad** | Etiquetas `aria-*`, cierre del menú con `Escape`, bloqueo de scroll de fondo, labels asociados a cada campo del formulario. |
| **Movimiento reducido** | Las animaciones respetan `prefers-reduced-motion`. |
| **Design tokens** | Paleta, tipografías, radios, sombras y escala de `z-index` definidos como variables CSS. |
| **Sin dependencias de UI** | Solo `react-icons`; nada de frameworks CSS ni librerías de componentes. |
| **CTA flotante de WhatsApp** | Botón fijo de contacto rápido, visible en toda la página. |

### Secciones

`TopBar` · `Navbar` · `Hero` · `Stats` · `Services` · `About` · `WhyChoose` ·
`Testimonials` · `Locations` · `CtaBand` · `Contact` · `Footer` · `WhatsappFab`

---

## Stack

| Capa | Tecnología |
|---|---|
| UI | [React 18](https://react.dev) |
| Build & dev server | [Vite 5](https://vite.dev) |
| Estilos | CSS plano con variables nativas (sin preprocesadores ni Tailwind) |
| Iconografía | [react-icons](https://react-icons.github.io/react-icons/) (Feather + Font Awesome 6) |
| Tipografías | Montserrat (títulos) + Source Sans 3 (cuerpo), vía Google Fonts |

---

## Inicio rápido

**Requisitos:** Node.js 18 o superior y npm.

```bash
# 1. Clonar el repositorio
git clone https://github.com/<usuario>/neurosalud-landing.git
cd neurosalud-landing

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```

La aplicación queda disponible en **http://localhost:5173** (se abre automáticamente).

---

## Scripts disponibles

| Script | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR en el puerto 5173. |
| `npm run build` | Build de producción optimizado en `dist/`. |
| `npm run preview` | Sirve localmente el build de producción para verificarlo. |

---

## Estructura del proyecto

```
Clinica-Salud/
├── public/
│   ├── favicon.svg
│   └── images/              # Fotografías del hero, especialidades y equipo
├── src/
│   ├── components/          # Una sección por componente + su CSS co-localizado
│   │   ├── Navbar.jsx / Navbar.css
│   │   ├── Hero.jsx   / Hero.css
│   │   └── ...
│   ├── data/
│   │   └── site.js          # ← Fuente única de contenido
│   ├── hooks/
│   │   ├── useCountUp.js    # Contador animado con easing y reduced-motion
│   │   └── useReveal.js     # Revelado de secciones al hacer scroll
│   ├── lib/
│   │   ├── icons.js         # Barrel de iconos + mapa nombre → componente
│   │   └── links.js         # Destinos de los CTA (demo: sin redirecciones)
│   ├── index.css            # Design tokens y estilos globales
│   ├── App.jsx              # Composición de las secciones
│   └── main.jsx             # Punto de entrada
├── index.html
└── vite.config.js
```

**Convenciones**

- Cada componente importa su propio archivo CSS; no hay hojas de estilo globales por sección.
- Los datos nunca se escriben dentro de los componentes: se leen desde `src/data/site.js`.
- Los iconos se importan siempre desde `src/lib/icons.js`, no directamente de `react-icons`.

---

## Personalización

Casi toda la landing se adapta sin tocar componentes.

**1. Contenido** — edite [`src/data/site.js`](src/data/site.js):

```js
export const brand = {
  doctor: 'Dr. Mauricio Herrera Solano',
  clinic: 'NeuroSalud',
  phoneDisplay: '+506 6000-0000',
  email: 'citas@neurosalud.cr',
  address: 'Torre Médica La Sabana, San José, Costa Rica',
  // ...
}
```

Los exports `brand`, `nav`, `hero`, `stats`, `services`, `about`, `reasons`,
`testimonials` y `locations` controlan navegación, métricas, especialidades,
perfil profesional, diferenciadores, testimonios y sedes.

**2. Identidad visual** — ajuste los tokens en [`src/index.css`](src/index.css):

```css
:root {
  --c-navy: #16254c;   /* Base institucional */
  --c-blue: #2f6fb5;   /* Primario, accesible sobre blanco */
  --c-green: #4f9e78;  /* Acento */
  --font-head: 'Montserrat', system-ui, sans-serif;
  --font-body: 'Source Sans 3', system-ui, sans-serif;
}
```

**3. Imágenes** — reemplace los archivos de `public/images/` conservando los nombres,
o actualice las rutas en `site.js`.

**4. Iconos de métricas y diferenciadores** — se referencian por nombre (`'activity'`,
`'shield'`, …) y se resuelven con el mapa `iconByName` de [`src/lib/icons.js`](src/lib/icons.js).
Para añadir uno nuevo, expórtelo y regístrelo en ese mapa.

**5. Enlaces reales** — en la demo los CTA hacen scroll a `#contacto` y los enlaces sociales
son inertes. Para conectarlos a destinos reales, edite [`src/lib/links.js`](src/lib/links.js)
y sustituya `AGENDA_HREF` y el manejador `noRedirect`.

---

## Despliegue

El proyecto genera un sitio completamente estático, compatible con cualquier hosting de
archivos estáticos (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

```bash
npm run build     # genera dist/
npm run preview   # verifica el build antes de publicar
```

| Plataforma | Build command | Output directory |
|---|---|---|
| Vercel / Netlify / Cloudflare Pages | `npm run build` | `dist` |

> Para GitHub Pages en un subdirectorio, defina `base: '/<nombre-del-repo>/'` en
> [`vite.config.js`](vite.config.js) antes de compilar.

---

## Aviso de contenido

Este repositorio es una **pieza de portafolio con fines demostrativos**:

- El profesional, la clínica, las sedes y los testimonios son **ficticios**.
- Los teléfonos, correos y direcciones **no corresponden a contactos reales**.
- El formulario de contacto **no envía datos**: solo muestra un estado de confirmación local.
- El contenido no constituye información ni asesoría médica de ningún tipo.
- Las imágenes se incluyen únicamente con fines de maquetación; verifique las licencias
  correspondientes antes de reutilizarlas en un proyecto real.

---

## Licencia

Distribuido bajo licencia [MIT](LICENSE). El código puede reutilizarse libremente;
la marca, los textos y las imágenes de demostración no forman parte de la licencia.

---

<div align="center">
<sub>Proyecto de portafolio · Desarrollo front-end</sub>
</div>

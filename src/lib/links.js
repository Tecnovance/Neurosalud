// Demo: la landing NO redirige a ningún sitio externo.
// Los CTA principales hacen scroll interno a la sección de contacto,
// y los enlaces sociales / de contacto son inertes (no navegan).

export const AGENDA_HREF = '#contacto'

// onClick para enlaces demo: evita cualquier navegación.
export const noRedirect = (e) => e.preventDefault()

// Datos demo de la landing. Todo es ficticio y editable.

export const brand = {
  doctor: 'Dr. Mauricio Herrera Solano',
  role: 'Neurocirujano',
  clinic: 'NeuroSalud',
  clinicFull: 'NeuroSalud Costa Rica',
  tagline: 'Centro de Neurocirugía y Columna',
  phoneDisplay: '+506 6000-0000',
  emergencyDisplay: '+506 2222-1000',
  email: 'citas@neurosalud.cr',
  address: 'Torre Médica La Sabana, San José, Costa Rica',
  photo: '/images/doctor.jpg',
}

export const nav = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'El especialista', href: '#especialista' },
  { label: 'Sedes', href: '#sedes' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Contacto', href: '#contacto' },
]

export const hero = {
  kicker: 'Neurocirugía de alta especialidad',
  title: 'Cuidamos lo más complejo del cuerpo humano',
  subtitle:
    'Diagnóstico y tratamiento quirúrgico de enfermedades del cerebro, la columna y el sistema nervioso, con tecnología de vanguardia y atención centrada en el paciente.',
  ctaPrimary: 'Agendar cita',
  ctaSecondary: 'Ver especialidades',
}

// `to` es el número final que anima el contador; prefix/suffix lo decoran.
export const stats = [
  { icon: 'activity', prefix: '+', to: 3000, suffix: '', label: 'Cirugías realizadas' },
  { icon: 'award', prefix: '+', to: 15, suffix: '', label: 'Años de experiencia' },
  { icon: 'map', prefix: '', to: 3, suffix: '', label: 'Sedes en el país' },
  { icon: 'smile', prefix: '', to: 98, suffix: '%', label: 'Pacientes satisfechos' },
]

export const services = [
  {
    img: '/images/svc-cerebral.jpg',
    title: 'Cirugía cerebral',
    text: 'Craneotomías y abordajes de precisión para patologías intracraneales, con neuronavegación.',
  },
  {
    img: '/images/svc-tumores.jpg',
    title: 'Cirugía de tumores',
    text: 'Resección de tumores cerebrales y de la médula con planificación quirúrgica avanzada.',
  },
  {
    img: '/images/svc-columna.jpg',
    title: 'Columna y hernias discales',
    text: 'Cirugía de columna mínimamente invasiva para aliviar el dolor y recuperar la movilidad.',
  },
  {
    img: '/images/svc-urgencias.jpg',
    title: 'Trauma y urgencias',
    text: 'Manejo integral de la lesión cerebral traumática y emergencias neuroquirúrgicas.',
  },
  {
    img: '/images/svc-quirofano.jpg',
    title: 'Cirugía mínimamente invasiva',
    text: 'Quirófanos equipados con tecnología de última generación para una recuperación más rápida.',
  },
  {
    img: '/images/svc-consulta.jpg',
    title: 'Consulta y seguimiento',
    text: 'Valoración neurológica, segunda opinión y acompañamiento durante todo el tratamiento.',
  },
]

export const about = {
  lead: 'Un especialista, un equipo y la tecnología para tratar los casos más complejos.',
  paragraphs: [
    'Con más de 3.000 cirugías realizadas y 15 años de trayectoria en centros médicos de referencia, el Dr. Mauricio Herrera Solano se especializa en el tratamiento quirúrgico de enfermedades del cerebro, la médula espinal y la columna vertebral.',
    'Su práctica combina protocolos internacionales, tecnología de última generación y un trato cercano, diseñando soluciones individualizadas para cada paciente y su familia.',
  ],
  credentials: [
    'Especialista en Neurocirugía — Universidad de Costa Rica',
    'Cirugía de columna mínimamente invasiva',
    'Miembro de la Asociación Costarricense de Neurocirugía',
    'Fellowship en tumores cerebrales, México',
  ],
}

export const reasons = [
  {
    icon: 'shield',
    title: 'Seguridad quirúrgica',
    text: 'Protocolos internacionales y monitoreo neurofisiológico intraoperatorio.',
  },
  {
    icon: 'cpu',
    title: 'Tecnología de vanguardia',
    text: 'Neuronavegación, microscopía y técnicas mínimamente invasivas.',
  },
  {
    icon: 'users',
    title: 'Equipo multidisciplinario',
    text: 'Neurología, anestesiología, imágenes y rehabilitación coordinados.',
  },
  {
    icon: 'heart',
    title: 'Atención humana',
    text: 'Acompañamiento cercano al paciente y su familia en cada etapa.',
  },
]

export const testimonials = [
  {
    name: 'Paulina Prado M.',
    source: 'Google',
    text: 'Excelente profesional. Me explicó todo con paciencia y la cirugía fue un éxito. Muy agradecida.',
  },
  {
    name: 'Mariela Rojas H.',
    source: 'Google',
    text: 'Además de su capacidad médica, destaca su calidad humana. Me sentí acompañada en todo el proceso.',
  },
  {
    name: 'Carlos Venegas',
    source: 'Facebook',
    text: 'Trato amable y mucho profesionalismo. Recomiendo al Dr. Herrera sin dudarlo.',
  },
  {
    name: 'Milagro Monge',
    source: 'Facebook',
    text: 'Un excelente neurocirujano. Resolvió mi hernia discal y hoy tengo vida sin dolor.',
  },
]

export const locations = [
  {
    city: 'San José',
    place: 'Torre Médica La Sabana',
    address: 'Piso 4, San José centro',
    days: 'Lunes y miércoles',
  },
  {
    city: 'Cartago',
    place: 'Clínica Nuestra Señora de los Ángeles',
    address: 'Avenida 2, contiguo a la Basílica',
    days: 'Martes',
  },
  {
    city: 'Heredia',
    place: 'Centro Médico Heredia',
    address: 'Del parque central, 200 m norte',
    days: 'Jueves y viernes',
  },
]

// ─────────────────────────────────────────────────────────────
// TODO EL CONTENIDO DE LA WEB ESTÁ AQUÍ.
// Las imágenes van en /public/images/ con el nombre indicado.
// Información tomada de las redes oficiales de la Dra. Karla Morales,
// del Estudio MAC Asociados y de la Red Jurídica Femenina del Perú.
// ─────────────────────────────────────────────────────────────

export const firma = {
  nombre: 'MAC',
  nombreCompleto: 'Estudio Jurídico MAC Asociados',
  subtitulo: 'Estudio Jurídico · Asesoría Integral',
  razonSocial: 'Estudio MAC Asociados – Asesoría Integral S.A.C.',
  ciudad: 'Castilla, Piura – Perú',
  telefonos: ['958 164 477'],
  whatsapp: '51958164477', // solo números, con código de país (51 = Perú)
  // Mensaje que aparece escrito al abrir el chat de WhatsApp
  whatsappMensaje:
    'Hola, vengo de su página web. Quisiera solicitar una asesoría legal sobre el siguiente tema: ',
  atencion: 'Atención a empresas y personas en todo el Perú, presencial o virtual',
  sedes: [{ ciudad: 'Castilla, Piura', direccion: 'Atención presencial con cita previa' }],
  redes: {
    facebook: 'https://www.facebook.com/mac.asociados.714',
    instagram: 'https://www.instagram.com/karlamorales_macasociados',
    redFacebook: 'https://www.facebook.com/profile.php?id=61590279939009',
    redInstagram: 'https://www.instagram.com/red.juridica.femenina.peru',
  },
};

// Enlace de WhatsApp con el mensaje ya escrito
export const wa = (mensaje: string) => `https://wa.me/${firma.whatsapp}?text=${encodeURIComponent(mensaje)}`;
export const whatsappUrl = wa(firma.whatsappMensaje);

export const nav = [
  { label: 'El Estudio', href: '#estudio' },
  { label: 'Servicios', href: '#areas' },
  { label: 'Casos frecuentes', href: '#casos' },
  { label: 'Programas', href: '#programas' },
  { label: 'Red Jurídica Femenina', href: '#red' },
  { label: 'Contacto', href: '#contacto' },
];

export const hero = {
  imagen: '/images/hero.jpg',
  pretitulo: 'Abogada laboral y tributaria · Piura',
  titulo: 'Protegemos empresas. Defendemos personas.',
  bajada: 'Prevención legal hoy. Seguridad jurídica mañana.',
};

export const nosotros = {
  pretitulo: 'El Estudio',
  destacado:
    'Asesoría legal para prevenir contingencias y defender derechos. Atendemos a empresas y personas en todo el Perú.',
  texto: [
    'Estudio MAC Asociados – Asesoría Integral S.A.C. es un estudio jurídico con sede en Castilla, Piura, dirigido por la Dra. Karla B. Morales Fiestas. Nos especializamos en derecho laboral y tributario, y contamos con un equipo contable para acompañar a las empresas en sus obligaciones ante SUNAT.',
    'Asesoramos a trabajadores que necesitan hacer valer sus derechos y a empleadores que quieren cumplir la ley antes de que llegue una inspección de SUNAFIL o una fiscalización de SUNAT. Atendemos de forma presencial o virtual.',
  ],
  enlaces: [
    { label: 'Ver servicios', href: '#areas' },
    { label: 'Conoce a la directora', href: '#directora' },
  ],
};

export const pilares = [
  { titulo: 'Asesoría jurídica', texto: 'Orientación clara para tomar buenas decisiones legales.' },
  { titulo: 'Prevención legal', texto: 'Detectamos riesgos antes de que se conviertan en multas o juicios.' },
  { titulo: 'Soluciones estratégicas', texto: 'Una estrategia pensada para cada caso, no una receta.' },
];

export const bandas = {
  banda1: { src: '/images/banda-abogada-1.jpg', alt: 'Abogada revisando un expediente en su despacho' },
  banda2: { src: '/images/banda-abogada-2.jpg', alt: 'Abogada trabajando en su escritorio junto a la estatua de la justicia' },
  galeria: [
    { src: '/images/galeria-1.jpg', alt: 'Abogada asesorando a un cliente' },
    { src: '/images/galeria-2.jpg', alt: 'Revisión y firma de un contrato' },
  ],
};

export const areas = {
  pretitulo: 'Servicios',
  destacado: 'Especialistas en derecho laboral y tributario, con asesoría integral para empresas y personas.',
  lista: [
    {
      titulo: 'Laboral para trabajadores',
      detalle: 'Despidos, renuncias forzadas, trabajo sin planilla, recibos por honorarios encubiertos, horas extras, CTS, vacaciones, gratificaciones y liquidaciones.',
    },
    {
      titulo: 'Laboral para empleadores',
      detalle: 'Cumplimiento laboral, planillas, contratos sujetos a modalidad, despidos bien hechos, reglamentos internos y defensa ante inspecciones de SUNAFIL.',
    },
    {
      titulo: 'Seguridad y Salud en el Trabajo',
      detalle: 'Implementación de la Ley N.° 29783, prevención de riesgos, protocolos ante lluvias y emergencias, y SCTR para actividades de alto riesgo.',
    },
    {
      titulo: 'Tributario',
      detalle: 'Fiscalizaciones de SUNAT, crédito fiscal del IGV, detracciones, facturación electrónica, SIRE e incremento patrimonial no justificado.',
    },
    {
      titulo: 'Contable',
      detalle: 'Declaraciones mensuales, libros electrónicos, control de vencimientos tributarios y prevención de multas.',
    },
    {
      titulo: 'Corporativo',
      detalle: 'Constitución de empresas y estatutos a la medida: socios, gerencia, transferencia de participaciones y prevención de conflictos societarios.',
    },
  ],
  otras: 'También asesoramos en derecho administrativo, penal y de familia.',
};

export const dosLados = {
  titulo: 'Asesoría para trabajadores y empleadores',
  destacado: 'Cumplir la ley no es un gasto, es una inversión. Y tu trabajo también tiene valor.',
  columnas: [
    {
      titulo: 'Si eres trabajador',
      intro: 'Que no te registren en planilla no significa que no tengas derechos.',
      items: ['Remuneración y horas extras', 'Descansos y vacaciones', 'EsSalud desde el inicio', 'CTS, gratificaciones y asignación familiar', 'Defensa ante despidos y renuncias forzadas'],
    },
    {
      titulo: 'Si eres empleador',
      intro: 'Tener trabajadores fuera de planilla puede salir muy caro.',
      items: ['Multas de SUNAFIL', 'Pagos retroactivos de beneficios', 'Riesgo de inspección en cualquier momento', 'Reposiciones e indemnizaciones por despidos mal hechos', 'Contingencias ante SUNAT'],
    },
  ],
  enlace: 'Consulta tu caso',
};

// Casos tomados de las publicaciones de la Dra. Morales en redes sociales
export const casos = {
  pretitulo: 'Casos frecuentes',
  destacado: '¿Te pasó algo de esto? Cada caso se analiza de forma individual, pero conocer tus derechos marca la diferencia.',
  lista: [
    {
      tag: 'Laboral',
      pregunta: '¿Te dijeron que lo mejor es que renuncies?',
      respuesta: 'Si tú no decidiste terminar el vínculo, no conviertas la decisión de la empresa en tu renuncia. Una renuncia obtenida con presión o engaño puede cuestionarse.',
    },
    {
      tag: 'Laboral',
      pregunta: '¿Emites recibos por honorarios, pero tienes jefe y horario?',
      respuesta: 'Los hechos pesan más que el nombre del contrato. Si hay subordinación, podría existir una relación laboral con todos sus beneficios.',
    },
    {
      tag: 'Laboral',
      pregunta: '¿Tu jefe te escribe a las 10 p. m.?',
      respuesta: 'Si después de tu horario realizas trabajo efectivo, puede generar horas extras (+25 % y +35 %). Guarda mensajes y correos como prueba.',
    },
    {
      tag: 'Laboral',
      pregunta: '¿Tu contrato dice “plazo fijo”?',
      respuesta: 'Poner una fecha de vencimiento no basta. Sin causa objetiva, el contrato puede desnaturalizarse y considerarse a plazo indeterminado.',
    },
    {
      tag: 'Empresas',
      pregunta: '¿Vas a despedir a un trabajador?',
      respuesta: 'Un despido mal realizado puede costar reposición, indemnización y multas de SUNAFIL. Hazlo con asesoría desde el primer paso.',
    },
    {
      tag: 'Empresas',
      pregunta: '¿Depositaste la CTS a tiempo?',
      respuesta: 'No depositarla en plazo es una infracción grave: el empleador debe regularizar, pagar intereses y puede ser sancionado.',
    },
    {
      tag: 'Tributario',
      pregunta: '¿SUNAT rechazó tu factura electrónica?',
      respuesta: 'Tener el PDF y el XML no garantiza su validez. Si fue rechazada, SUNAT podría desconocer tu crédito fiscal del IGV.',
    },
    {
      tag: 'Tributario',
      pregunta: '¿Recibes muchos Yapeos y Plineos?',
      respuesta: 'No significa automáticamente pagar impuestos, pero si no puedes sustentar el origen del dinero, SUNAT podría ver un incremento patrimonial no justificado.',
    },
  ],
};

export const cita = {
  texto: 'Más que Derecho, impacto real.',
  autor: 'Estudio MAC Asociados',
};

export const directora = {
  pretitulo: 'Directora',
  nombre: 'Karla B. Morales Fiestas',
  cargo: 'Abogada · Especialista en Derecho Laboral y Tributario',
  foto: '/images/karla-morales.jpg',
  lema: 'Abogada · Líder · Comprometida',
  bio: [
    'Directora del Estudio MAC Asociados, en Piura. Su trabajo se centra en el derecho laboral y tributario y en la prevención de riesgos legales para empresas, sin perder de vista la defensa de los trabajadores.',
    'Es fundadora y Presidenta Ejecutiva de la Red Jurídica Femenina del Perú. Además, difunde en redes sociales análisis laborales y tributarios para que trabajadores y empresarios conozcan sus derechos y obligaciones, y participa en iniciativas sociales y de gestión de riesgos en Castilla.',
  ],
  frase: '“El liderazgo no empezó con un cargo, empezó con una decisión: involucrarme en lugar de quedarme mirando.”',
};

export const red = {
  pretitulo: 'Red Jurídica Femenina del Perú',
  titulo: 'Conecta. Crece. Posiciónate.',
  imagen: '/images/red-juridica.jpg',
  texto:
    'Una red nacional de mujeres del Derecho, formalmente constituida y fundada por la Dra. Karla Morales. No es un grupo masivo: es una red de abogadas con criterio, ética y visión, que ya cuenta con 14 coordinadoras en distintas regiones del país.',
  lista: [
    'Networking profesional real',
    'Intercambio de conocimiento jurídico',
    'Oportunidades laborales y alianzas estratégicas',
    'Capacitaciones con certificado gratuito para asociadas',
  ],
  actividades: [
    { titulo: 'Martes en Red', texto: 'Transmisiones en vivo con especialistas sobre temas que interesan a la ciudadanía.' },
    { titulo: 'Abogacía 360°', texto: 'Encuentros virtuales de formación: estrategia, negociación, IA aplicada y marca personal.' },
  ],
  requisito: 'Para abogadas y bachilleres en Derecho de todo el Perú.',
  pasos: [
    { titulo: 'Envía tu solicitud', texto: 'Completa el formulario de incorporación como asociada.' },
    { titulo: 'Evaluación', texto: 'La Junta Directiva verifica tus datos y evalúa la solicitud, conforme al Estatuto.' },
    { titulo: 'Constancia', texto: 'Al aprobarse, recibes tu número de registro institucional y tu Constancia de Incorporación.' },
  ],
  lema: 'Unidas · Capacitadas · Influyentes · Líderes',
  inscripcion: 'https://docs.google.com/forms/d/e/1FAIpQLSehAtTQnVqivc8jXusm8j6oY0FKcQm3splPiXR4Ve_B2ophgw/viewform',
  email: 'red.juridica.fememina.peru@gmail.com',
};

// Programas del catálogo de WhatsApp del Estudio
export const programas = {
  pretitulo: 'Nuestros programas',
  destacado: 'Asesoría, capacitación y espacios para informar a la ciudadanía y fortalecer a las abogadas del Perú.',
  items: [
    {
      tag: 'Asesoría laboral',
      titulo: 'Descansos médicos',
      texto: 'Qué es, quién paga, cómo se canjea el certificado ante EsSalud, obligaciones del trabajador y del empleador, y los riesgos legales más frecuentes.',
      imagen: '/images/programa-descansos-medicos.jpg',
      cta: 'Consultar',
      mensaje: 'Hola, vengo de su página web. Quisiera asesoría sobre descansos médicos.',
    },
    {
      tag: 'Asesoría gratuita',
      titulo: 'Violencia contra la mujer',
      texto: 'Asesoría gratuita a nivel nacional en casos de violencia contra la mujer e integrantes del grupo familiar, y capacitación sobre medidas de protección.',
      imagen: '/images/programa-violencia-mujer.jpg',
      cta: 'Pedir ayuda',
      mensaje: 'Hola, vengo de su página web. Necesito orientación sobre un caso de violencia contra la mujer.',
    },
    {
      tag: 'Red Jurídica Femenina',
      titulo: 'Abogacía 360°',
      texto: 'Encuentro virtual de formación para asociadas: estrategia jurídica, negociación, tecnología e IA y marca personal. Con certificación gratuita.',
      imagen: '/images/programa-abogacia-360.jpg',
      cta: 'Quiero participar',
      mensaje: 'Hola, soy abogada y quisiera información sobre Abogacía 360° de la Red Jurídica Femenina del Perú.',
    },
    {
      tag: 'En vivo por TikTok',
      titulo: 'Martes en Red',
      texto: 'Todos los martes a las 8:00 p. m., abogadas especialistas responden en vivo dudas sobre familia, penal, seguros y más.',
      imagen: '/images/programa-martes-en-red.jpg',
      cta: 'Más información',
      mensaje: 'Hola, vengo de su página web. Quisiera información sobre Martes en Red.',
    },
  ],
};

export const mapa = {
  pretitulo: 'Encuéntranos en',
  direccion: 'Castilla, Piura',
  // Lo que se busca en Google Maps. Cambiar por la dirección exacta cuando se tenga.
  consulta: 'Castilla, Piura, Perú',
};

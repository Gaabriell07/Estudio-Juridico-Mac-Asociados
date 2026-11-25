// ─────────────────────────────────────────────────────────────
// TODO EL CONTENIDO DE LA WEB ESTÁ AQUÍ.
// Las imágenes van en /public/images/ con el nombre indicado.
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
export const whatsappUrl = `https://wa.me/${firma.whatsapp}?text=${encodeURIComponent(firma.whatsappMensaje)}`;

export const nav = [
  { label: 'El Estudio', href: '#estudio' },
  { label: 'Áreas', href: '#areas' },
  { label: 'Directora', href: '#directora' },
  { label: 'Red Jurídica Femenina', href: '#red' },
  { label: 'Contacto', href: '#contacto' },
];

export const hero = {
  imagen: '/images/hero.jpg',
  pretitulo: 'Asesoría legal en Piura y todo el Perú',
  titulo: 'Protegemos empresas. Defendemos personas.',
};

export const nosotros = {
  pretitulo: 'El Estudio',
  destacado:
    'Asesoría legal para prevenir contingencias y defender derechos. Atendemos a empresas y personas en todo el Perú.',
  texto: [
    'Estudio MAC Asociados es un estudio jurídico con sede en Castilla, Piura, dirigido por la abogada Karla B. Morales Fiestas. Somos especialistas en derecho laboral y tributario, y también asesoramos en materia corporativa, administrativa, penal y de familia.',
    'Trabajamos con un enfoque preventivo: revisamos a tiempo lo que puede convertirse en un problema y, cuando hace falta, defendemos tus derechos con firmeza. Atendemos de forma presencial o virtual.',
  ],
  enlaces: [
    { label: 'Ver áreas de práctica', href: '#areas' },
    { label: 'Conoce a la directora', href: '#directora' },
  ],
};

export const pilares = [
  { titulo: 'Asesoría jurídica', texto: 'Orientación clara para tomar buenas decisiones legales.' },
  { titulo: 'Prevención legal', texto: 'Detectamos riesgos antes de que se conviertan en multas o juicios.' },
  { titulo: 'Soluciones estratégicas', texto: 'Una estrategia pensada para cada caso, no una receta.' },
];

export const bandas = {
  banda1: '/images/banda-1.jpg',
  banda2: '/images/banda-2.jpg',
  galeria: ['/images/galeria-1.jpg', '/images/galeria-2.jpg'],
};

export const areas = {
  pretitulo: 'Áreas de Práctica',
  destacado: 'Especialistas en derecho laboral y tributario, con asesoría integral para empresas y personas.',
  lista: [
    { titulo: 'Derecho Laboral', detalle: 'Trabajadores sin planilla, despidos, beneficios sociales, CTS, gratificaciones e inspecciones de SUNAFIL.' },
    { titulo: 'Derecho Tributario', detalle: 'Asesoría ante SUNAT, fiscalizaciones, reclamos y planificación tributaria.' },
    { titulo: 'Derecho Corporativo', detalle: 'Constitución de empresas, contratos y asesoría permanente a negocios.' },
    { titulo: 'Derecho Administrativo', detalle: 'Procedimientos ante entidades públicas, descargos y recursos.' },
    { titulo: 'Derecho Penal', detalle: 'Defensa técnica, denuncias y asesoría a agraviados.' },
    { titulo: 'Derecho de Familia', detalle: 'Alimentos, divorcio, tenencia y régimen de visitas.' },
  ],
};

export const dosLados = {
  titulo: 'Asesoría para trabajadores y empleadores',
  destacado: 'Cumplir la ley no es un gasto, es una inversión. Y tu trabajo también tiene valor.',
  columnas: [
    {
      titulo: 'Si eres trabajador',
      texto:
        'Que no te registren en planilla no significa que no tengas derechos. Te ayudamos a reclamar tu remuneración, horas extras, vacaciones, EsSalud y beneficios sociales como CTS y gratificaciones.',
    },
    {
      titulo: 'Si eres empleador',
      texto:
        'Tener trabajadores fuera de planilla puede salir muy caro: multas de SUNAFIL, pagos retroactivos e inspecciones. Te ayudamos a ordenar tu empresa y a cumplir la norma a tiempo.',
    },
  ],
  enlaces: [{ label: 'Consulta tu caso', href: '#contacto' }],
};

export const cita = {
  texto: 'Más que Derecho, impacto real.',
  autor: 'Estudio MAC Asociados',
};

export const directora = {
  pretitulo: 'Directora',
  nombre: 'Karla B. Morales Fiestas',
  cargo: 'Abogada laboral y tributaria',
  foto: '/images/karla-morales.jpg',
  lema: 'Abogada · Líder · Comprometida',
  bio: [
    'Dirige el Estudio MAC Asociados desde Piura, con un trabajo centrado en el derecho laboral y tributario y en la prevención de riesgos legales para empresas.',
    'Es impulsora de la Red Jurídica Femenina del Perú, una red nacional de abogadas que conecta, capacita y promueve el liderazgo femenino en el Derecho.',
  ],
  frase: '“No me definen los cargos, sino mis convicciones, mis decisiones y las huellas que dejo en el camino.”',
};

export const red = {
  pretitulo: 'Red Jurídica Femenina del Perú',
  titulo: 'Conecta. Crece. Posiciónate.',
  imagen: '/images/red-juridica.jpg',
  texto:
    'Un espacio para abogadas de todo el Perú, impulsado por Karla Morales. No es un grupo masivo: es una red de abogadas con criterio, ética y visión, que ya cuenta con coordinadoras en distintas regiones del país.',
  lista: [
    'Networking profesional real',
    'Intercambio de conocimiento jurídico',
    'Oportunidades laborales y alianzas estratégicas',
    'Capacitaciones con certificado para asociadas',
  ],
  lema: 'Unidas · Capacitadas · Influyentes · Líderes',
  mensajeWhatsapp: 'Hola, soy abogada y quisiera información para unirme a la Red Jurídica Femenina del Perú.',
};

export const porque = {
  pretitulo: '¿Por qué elegirnos?',
  items: [
    {
      titulo: 'Enfoque preventivo',
      texto: 'Te ayudamos a evitar multas, contingencias y juicios antes de que ocurran.',
      imagen: '/images/porque-1.jpg',
    },
    {
      titulo: 'Atención en todo el Perú',
      texto: 'Desde Piura atendemos a empresas y personas de todo el país, de forma presencial o virtual.',
      imagen: '/images/porque-2.jpg',
    },
    {
      titulo: 'Especialistas laborales y tributarios',
      texto: 'Conocemos a fondo SUNAFIL y SUNAT, donde se juegan los riesgos más costosos para una empresa.',
      imagen: '/images/porque-3.jpg',
    },
    {
      titulo: 'Trato cercano',
      texto: 'Te explicamos tu caso con claridad y te mantenemos informado en cada etapa.',
      imagen: '/images/porque-4.jpg',
    },
  ],
};

export const mapa = {
  pretitulo: 'Encuéntranos en',
  direccion: 'Castilla, Piura',
  // Lo que se busca en Google Maps. Cambiar por la dirección exacta cuando se tenga.
  consulta: 'Castilla, Piura, Perú',
};

// Fotos con licencia Creative Commons que exigen dar crédito
export const creditos = [
  { autor: 'Edward J. Quevedo Macalupú', licencia: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:PLAZA_DE_ARMAS_DE_PIURA_-_PIURA.jpg' },
  { autor: 'Solperuano', licencia: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:PUENTE_BOLOGNESI_-_PIURA.jpg' },
  { autor: 'Pitxiquin', licencia: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Plaza_de_Armas_de_Piura02.jpg' },
];

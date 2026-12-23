/**
 * ============================================================
 *  DATOS DE LA INVITACIÓN — EDITA AQUÍ
 * ============================================================
 *  Todo el contenido de la invitación se toma de este archivo.
 *  Cambia los textos entre comillas y guarda: la invitación se
 *  actualiza sola. No es necesario tocar los componentes.
 *
 *  Colores y tipografías: src/styles/variables.css
 * ============================================================
 */

export const invitacion = {
  quinceanera: {
    nombre: 'Paulina',
    apellidos: 'Usquiano Calle',
    nombreCompleto: 'Paulina Usquiano Calle',
    inicial: 'P', // Monograma del sello y del medallón
  },

  // Experiencia 1: tarjeta cerrada
  sobre: {
    mensaje: 'Una invitación especial para ti',
    boton: 'ABRIR INVITACIÓN',
  },

  // 01. Portada principal
  portada: {
    celebracion: 'Mis quince años',
  },

  // Datos del evento
  evento: {
    // Fecha y hora exactas del evento con la zona horaria de Colombia (UTC-05:00).
    // Formato: AAAA-MM-DDTHH:MM:SS-05:00
    fechaISO: '2027-01-30T19:00:00-05:00',
    zonaHoraria: 'America/Bogota',

    // Textos que se muestran en pantalla
    diaSemana: 'Sábado',
    dia: '30',
    mes: 'Enero',
    anio: '2027',
    fechaTexto: 'Sábado 30 de enero de 2027',
    fechaCorta: '30 · 01 · 2027',
    horaTexto: '7:00 p. m.',

    lugar: 'Salón de eventos, sexto piso',
    direccion: 'Cl. 52 #44-38, barrio Prado, Bello',
    // Texto que se envía a Google Maps para buscar el lugar
    busquedaMapa: 'Cl. 52 #44-38, Prado, Bello, Antioquia, Colombia',
  },

  // 02. Mensaje de invitación (texto exacto)
  mensaje:
    'Hoy dejo atrás una etapa en mi vida, dando gracias a Dios por tantos momentos de juego e inocencia vividos, e inicio una nueva etapa donde la fe y la esperanza en Dios serán la luz que guíe mi caminar. Por eso quiero que personas especiales como tú me acompañen a celebrar en este día tan especial.',

  // 03. Cuenta regresiva
  cuentaRegresiva: {
    titulo: 'Falta muy poco',
    mensajeFinal: '¡Llegó el gran día!',
    mensajeFinalDetalle: 'Gracias por celebrar conmigo esta noche tan especial.',
  },

  // 05. Código de vestuario
  vestuario: {
    titulo: 'Código de vestuario',
    texto: 'Traje formal.',
    color: 'Todos de negro.',
  },

  // Sugerencia de regalo (se muestra en la tarjeta del código de vestuario)
  regalo: {
    etiqueta: 'Sugerencia de regalo',
    titulo: 'Lluvia de sobres',
  },

  // 06. Confirmación de asistencia por WhatsApp
  confirmacion: {
    // Número con indicativo de país (57 = Colombia), sin espacios ni signos.
    whatsapp: '573216038125',
    numeroVisible: '321 603 8125',
    texto:
      'Tu presencia hará de esta noche un recuerdo inolvidable. Escribe tu nombre, cuéntame si podrás acompañarme y envíame tu respuesta por WhatsApp.',
    campoNombre: 'Nombre del invitado',
    ayudaNombre: 'Escribe tu nombre completo',
    pregunta: '¿Asistirás?',
    opcionSi: 'Sí, asistiré',
    opcionNo: 'No podré asistir',
    boton: 'CONFIRMAR POR WHATSAPP',
    nota: 'Se abrirá WhatsApp con tu respuesta lista para enviar.',
    // Mensajes que llegan por WhatsApp. {nombre} se reemplaza por el nombre escrito.
    // Los asteriscos ponen el texto en negrita dentro de WhatsApp.
    mensajeSi:
      '¡Hola! Soy *{nombre}* y con mucha alegría confirmo que *SÍ asistiré* a los quince años de Paulina Usquiano Calle el sábado 30 de enero de 2027 a las 7:00 p. m. ¡Nos vemos allá!',
    mensajeNo:
      '¡Hola! Soy *{nombre}*. Con mucho cariño te cuento que *NO podré asistir* a los quince años de Paulina Usquiano Calle el sábado 30 de enero de 2027. ¡Le deseo una noche maravillosa!',
  },

  // 07. Despedida
  despedida: {
    titulo: 'Gracias',
    texto:
      'Gracias por ser parte de mi historia y por acompañarme en el comienzo de esta nueva etapa. Te espero para celebrar juntos una noche llena de alegría y amor.',
    firma: 'Con cariño,',
  },

  // Música de fondo (ver README → "Incorporar la canción")
  musica: {
    src: '/audio/cancion.mp3',
    volumen: 0.6, // 0 = silencio, 1 = máximo
  },

  // Fotografías (opcionales). Copia las fotos en public/images/
  // y escribe aquí sus rutas. Si se dejan vacías, la invitación
  // muestra el monograma dorado y oculta la galería.
  fotos: {
    portada: null, // Ejemplo: '/images/paulina-portada.jpg'
    galeria: [
      // { src: '/images/foto-1.jpg', alt: 'Paulina sonriendo' },
      // { src: '/images/foto-2.jpg', alt: 'Paulina con vestido de gala' },
    ],
  },
};

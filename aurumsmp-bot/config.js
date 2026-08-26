require('dotenv').config();

function parseList(value) {
  if (!value) return [];
  return value
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);
}

const config = {
  token: process.env.TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,
  ticketCategoryId: process.env.TICKET_CATEGORY_ID,
  staffRoleIds: parseList(process.env.STAFF_ROLE_IDS),
  logChannelId: process.env.LOG_CHANNEL_ID,
  welcomeChannelId: process.env.WELCOME_CHANNEL_ID,
  rulesChannelId: process.env.RULES_CHANNEL_ID,

  // Nombre del servidor mostrado en la bienvenida
  serverName: 'AurumSMP',

  // Color "amarillo oscuro" para todos los embeds del bot
  embedColor: '#B8860B',
};

// Categorias de tickets disponibles.
// key: identificador interno (usado para guardar en la base de datos y en customId)
// label / description / emoji: se muestran en el menu desplegable
// panelDescription: texto explicativo que se muestra en el panel principal
const ticketCategories = [
  {
    key: 'postulaciones',
    label: 'Postulaciones',
    emoji: '📋',
    description: 'Postúlate a un cupo de staff',
    panelDescription: 'Postúlate a algún cupo de staff después de haber hecho el formulario.',
  },
  {
    key: 'apelacion',
    label: 'Apelación',
    emoji: '⚖️',
    description: 'Apela una sanción con pruebas',
    panelDescription: 'Apelaciones de cualquier sanción, con su prueba requerida.',
  },
  {
    key: 'reportes',
    label: 'Reportes',
    emoji: '🚨',
    description: 'Reporta a un usuario con pruebas',
    panelDescription: 'Reporta a algún usuario que haya roto las reglas con pruebas.',
  },
  {
    key: 'soporte',
    label: 'Soporte',
    emoji: '🎫',
    description: 'Contacta al staff por cualquier duda',
    panelDescription: 'Contáctate con el staff con cualquier duda que tengas.',
  },
  {
    key: 'creador_contenido',
    label: 'Aplicar como Creador de Contenido',
    emoji: '🎥',
    description: '¿Eres streamer, YouTuber o TikToker?',
    panelDescription:
      '¿Eres streamer, youtuber o tiktoker y te gustaría recibir apoyo de parte de nuestra comunidad? Abre un ticket y cuéntanos sobre tu contenido. ¡Estaremos encantados de conocerte!',
  },
  {
    key: 'donaciones',
    label: 'Consultas sobre Donaciones',
    emoji: '💰',
    description: 'Dudas sobre Ko-fi, beneficios y pagos',
    panelDescription:
      'Si deseas apoyar el proyecto o tienes preguntas sobre Ko-fi, beneficios, métodos de pago u otros detalles, este es el lugar indicado.',
  },
];

module.exports = { config, ticketCategories };

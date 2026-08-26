const { EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder } = require('discord.js');
const { config, ticketCategories } = require('../config');

function buildTicketPanel() {
  const embed = new EmbedBuilder()
    .setColor(config.embedColor)
    .setTitle('📩 Sistema de Tickets')
    .setDescription(
      '¿Necesitas ayuda? Selecciona una categoría en el menú de abajo para abrir un ticket.\n\n' +
        ticketCategories
          .map((c) => `${c.emoji} **${c.label}** — ${c.panelDescription}`)
          .join('\n\n') +
        '\n\n⚠️ Solo puedes tener **un ticket abierto por categoría** a la vez. Incluye capturas, pruebas o cualquier detalle relevante al abrir tu ticket.'
    )
    .setFooter({ text: `${config.serverName} | Sistema de Tickets` });

  const select = new StringSelectMenuBuilder()
    .setCustomId('ticket-select')
    .setPlaceholder('Selecciona un tipo de ticket')
    .addOptions(
      ticketCategories.map((c) => ({
        label: c.label,
        description: c.description,
        value: c.key,
        emoji: c.emoji,
      }))
    );

  const row = new ActionRowBuilder().addComponents(select);

  return { embeds: [embed], components: [row] };
}

module.exports = { buildTicketPanel };

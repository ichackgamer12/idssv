const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { config } = require('../config');
const { findTicketByChannel, removeOpenTicket } = require('../utils/database');

async function handleCloseButton(interaction) {
  const embed = new EmbedBuilder()
    .setColor(config.embedColor)
    .setDescription('⚠️ ¿Seguro que quieres cerrar este ticket? Esta acción no se puede deshacer.');

  const confirmRow = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('confirm-close-ticket')
      .setLabel('Sí, cerrar')
      .setStyle(ButtonStyle.Danger),
    new ButtonBuilder()
      .setCustomId('cancel-close-ticket')
      .setLabel('Cancelar')
      .setStyle(ButtonStyle.Secondary)
  );

  await interaction.reply({ embeds: [embed], components: [confirmRow], ephemeral: true });
}

async function handleCancelClose(interaction) {
  await interaction.update({
    content: '❎ Cierre cancelado.',
    embeds: [],
    components: [],
  });
}

async function handleConfirmClose(interaction) {
  await interaction.update({
    content: '🔒 Cerrando ticket...',
    embeds: [],
    components: [],
  });

  const ticketInfo = findTicketByChannel(interaction.channel.id);

  const closingEmbed = new EmbedBuilder()
    .setColor(config.embedColor)
    .setTitle('Ticket cerrado')
    .setDescription(`Este ticket fue cerrado por ${interaction.user}.`)
    .setTimestamp();

  await interaction.channel.send({ embeds: [closingEmbed] });

  // Enviar log al canal de logs, si esta configurado
  if (config.logChannelId) {
    const logChannel = interaction.guild.channels.cache.get(config.logChannelId);
    if (logChannel) {
      const logEmbed = new EmbedBuilder()
        .setColor(config.embedColor)
        .setTitle('📁 Ticket cerrado')
        .addFields(
          { name: 'Canal', value: `#${interaction.channel.name}`, inline: true },
          { name: 'Cerrado por', value: `${interaction.user.tag}`, inline: true },
          {
            name: 'Categoría',
            value: ticketInfo ? ticketInfo.categoryKey : 'Desconocida',
            inline: true,
          }
        )
        .setTimestamp();
      logChannel.send({ embeds: [logEmbed] }).catch(() => {});
    }
  }

  if (ticketInfo) {
    removeOpenTicket(ticketInfo.userId, ticketInfo.categoryKey);
  }

  setTimeout(() => {
    interaction.channel.delete().catch(() => {});
  }, 5000);
}

module.exports = { handleCloseButton, handleCancelClose, handleConfirmClose };

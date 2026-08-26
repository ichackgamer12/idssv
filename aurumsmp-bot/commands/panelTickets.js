const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { buildTicketPanel } = require('../handlers/ticketPanel');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('panel-tickets')
    .setDescription('Publica el panel de tickets en este canal (solo Staff/Admin).')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction) {
    const panel = buildTicketPanel();
    await interaction.channel.send(panel);
    await interaction.reply({ content: '✅ Panel de tickets publicado.', ephemeral: true });
  },
};

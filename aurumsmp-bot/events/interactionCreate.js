const { Events } = require('discord.js');
const { handleTicketSelect } = require('../handlers/ticketCreate');
const {
  handleCloseButton,
  handleCancelClose,
  handleConfirmClose,
} = require('../handlers/ticketClose');

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    try {
      // Comandos slash
      if (interaction.isChatInputCommand()) {
        const command = interaction.client.commands.get(interaction.commandName);
        if (!command) return;
        await command.execute(interaction);
        return;
      }

      // Menu desplegable para elegir categoria de ticket
      if (interaction.isStringSelectMenu() && interaction.customId === 'ticket-select') {
        await handleTicketSelect(interaction);
        return;
      }

      // Botones
      if (interaction.isButton()) {
        if (interaction.customId === 'close-ticket') {
          await handleCloseButton(interaction);
        } else if (interaction.customId === 'confirm-close-ticket') {
          await handleConfirmClose(interaction);
        } else if (interaction.customId === 'cancel-close-ticket') {
          await handleCancelClose(interaction);
        }
      }
    } catch (error) {
      console.error('Error manejando la interacción:', error);
      const errorPayload = {
        content: '❌ Ocurrió un error procesando tu solicitud. Contacta a un administrador.',
        ephemeral: true,
      };
      if (interaction.deferred || interaction.replied) {
        await interaction.editReply(errorPayload).catch(() => {});
      } else {
        await interaction.reply(errorPayload).catch(() => {});
      }
    }
  },
};

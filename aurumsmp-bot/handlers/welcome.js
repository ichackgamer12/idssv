const { EmbedBuilder, AttachmentBuilder } = require('discord.js');
const path = require('path');
const { config } = require('../config');

const BACKGROUND_PATH = path.join(__dirname, '..', 'assets', 'welcome-background.png');

async function sendWelcomeMessage(member) {
  const welcomeChannel = member.guild.channels.cache.get(config.welcomeChannelId);
  if (!welcomeChannel) {
    console.warn('⚠️ WELCOME_CHANNEL_ID no configurado o el canal no existe.');
    return;
  }

  const attachment = new AttachmentBuilder(BACKGROUND_PATH, { name: 'welcome-background.png' });

  const rulesMention = config.rulesChannelId ? `<#${config.rulesChannelId}>` : '#reglas';

  const embed = new EmbedBuilder()
    .setColor(config.embedColor)
    .setDescription(
      `¡Hola **${member.user.username}**, bienvenido a **${config.serverName}**! Esperamos disfrutes tu estadía en el servidor.\n\n` +
        `Te recomendamos visitar el canal ${rulesMention} para resolver cualquier duda que puedas tener.\n` +
        `Eres el miembro número **${member.guild.memberCount}**.`
    )
    .setThumbnail(member.guild.iconURL({ size: 256 }) || null)
    .setImage('attachment://welcome-background.png');

  await welcomeChannel
    .send({
      content: `${member}`,
      embeds: [embed],
      files: [attachment],
    })
    .catch((err) => console.error('Error enviando mensaje de bienvenida:', err));
}

module.exports = { sendWelcomeMessage };

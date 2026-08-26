const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  PermissionFlagsBits,
} = require('discord.js');
const { config, ticketCategories } = require('../config');
const { getOpenTicket, setOpenTicket } = require('../utils/database');

async function handleTicketSelect(interaction) {
  const categoryKey = interaction.values[0];
  const category = ticketCategories.find((c) => c.key === categoryKey);

  if (!category) {
    return interaction.reply({ content: 'Categoría inválida.', ephemeral: true });
  }

  const existingChannelId = getOpenTicket(interaction.user.id, categoryKey);
  if (existingChannelId) {
    const existingChannel = interaction.guild.channels.cache.get(existingChannelId);
    if (existingChannel) {
      return interaction.reply({
        content: `❌ Ya tienes un ticket abierto de **${category.label}**: ${existingChannel}.`,
        ephemeral: true,
      });
    }
  }

  await interaction.deferReply({ ephemeral: true });

  const permissionOverwrites = [
    {
      id: interaction.guild.roles.everyone.id,
      deny: [PermissionFlagsBits.ViewChannel],
    },
    {
      id: interaction.user.id,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.SendMessages,
        PermissionFlagsBits.ReadMessageHistory,
        PermissionFlagsBits.AttachFiles,
      ],
    },
    ...config.staffRoleIds.map((roleId) => ({
      id: roleId,
      allow: [
        PermissionFlagsBits.ViewChannel,
        PermissionFlagsBits.SendMessages,
        PermissionFlagsBits.ReadMessageHistory,
        PermissionFlagsBits.AttachFiles,
        PermissionFlagsBits.ManageMessages,
      ],
    })),
  ];

  let channel;
  try {
    channel = await interaction.guild.channels.create({
      name: `${category.key}-${interaction.user.username}`.slice(0, 90),
      type: ChannelType.GuildText,
      parent: config.ticketCategoryId || undefined,
      topic: `Ticket de ${category.label} | Abierto por ${interaction.user.tag} (${interaction.user.id})`,
      permissionOverwrites,
    });
  } catch (err) {
    console.error('Error creando el canal de ticket:', err);
    return interaction.editReply({
      content:
        '❌ No pude crear el canal del ticket. Verifica que el bot tenga el permiso "Gestionar Canales" y que el ID de categoría en el .env sea correcto.',
    });
  }

  setOpenTicket(interaction.user.id, categoryKey, channel.id);

  const staffMention = config.staffRoleIds.map((id) => `<@&${id}>`).join(' ');

  const embed = new EmbedBuilder()
    .setColor(config.embedColor)
    .setTitle(`${category.emoji} Ticket: ${category.label}`)
    .setDescription(
      `Hola ${interaction.user}, gracias por abrir un ticket.\n\n**Categoría:** ${category.label}\n${category.panelDescription}\n\nPor favor describe tu situación con el mayor detalle posible e incluye capturas o pruebas si aplica. Un miembro del staff te atenderá pronto.`
    )
    .setFooter({ text: `${config.serverName} | Ticket System` })
    .setTimestamp();

  const closeButton = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('close-ticket')
      .setLabel('Cerrar Ticket')
      .setStyle(ButtonStyle.Danger)
      .setEmoji('🔒')
  );

  await channel.send({
    content: `${interaction.user} ${staffMention}`,
    embeds: [embed],
    components: [closeButton],
  });

  await interaction.editReply({
    content: `✅ Tu ticket ha sido creado: ${channel}`,
  });
}

module.exports = { handleTicketSelect };

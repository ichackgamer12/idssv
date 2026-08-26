const { Events } = require('discord.js');
const { sendWelcomeMessage } = require('../handlers/welcome');

module.exports = {
  name: Events.GuildMemberAdd,
  async execute(member) {
    await sendWelcomeMessage(member);
  },
};

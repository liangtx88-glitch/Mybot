const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');
require('dotenv').config();

// -----------------------------------
// Keep bot alive on Railway 24/7
// -----------------------------------
const app = express();
app.get('/', (req, res) => res.send('Bot is running'));
app.listen(process.env.PORT || 3000);

// -----------------------------------
// Discord Bot
// -----------------------------------
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);

  // Bot status
  client.user.setPresence({
    activities: [{ name: "Powered by RBLX HUB", type: 0 }], // 0 = Playing
    status: "online" // online / idle / dnd / invisible
  });
});

// Simple command
client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    message.reply('Pong!');
  }
});

// Login
client.login(process.env.TOKEN);

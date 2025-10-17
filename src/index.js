const { Telegraf } = require('telegraf');
const dotenv = require('dotenv');

dotenv.config();

const botToken = process.env.BOT_TOKEN;
if (!botToken) {
  console.error('BOT_TOKEN is missing. Please set it in your .env file.');
  process.exit(1);
}

const bot = new Telegraf(botToken);

// Register command handlers
const registerStartHandler = require('./handlers/start');
const registerHelpHandler = require('./handlers/help');
const registerEchoHandler = require('./handlers/echo');

registerStartHandler(bot);
registerHelpHandler(bot);
registerEchoHandler(bot);

async function main() {
  try {
    // Ensure polling mode by removing any existing webhook
    await bot.telegram.deleteWebhook().catch(() => {});

    await bot.launch();
    console.log('Bot is up and polling...');

    // Graceful stop
    process.once('SIGINT', () => {
      console.log('SIGINT received. Stopping bot...');
      bot.stop('SIGINT');
    });
    process.once('SIGTERM', () => {
      console.log('SIGTERM received. Stopping bot...');
      bot.stop('SIGTERM');
    });
  } catch (error) {
    console.error('Failed to start bot:', error);
    process.exit(1);
  }
}

main();



import { Bot } from "grammy";

const BOT_TOKEN = process.env.BOT_TOKEN || "8659726749:AAHt5annAdlRTkG_nLwfT8n5HNj5duPJA90";

const bot = new Bot(BOT_TOKEN);

// Simple response for testing
bot.command("start", (ctx) => ctx.reply("Hermes Telegram Bot active! Send me a message and I'll forward it to the CLI agent."));

bot.command("help", (ctx) => ctx.reply("Commands:\n/start - Start bot\n/ping - Check bot is alive\n/status - Bot status"));

bot.command("ping", (ctx) => ctx.reply("pong"));

bot.command("status", (ctx) => ctx.reply("Bot is running on Railway!"));

// Echo all other messages for testing
bot.on("message", (ctx) => {
  const msg = ctx.message.text;
  console.log(`[TELEGRAM] From ${ctx.from?.id}: ${msg}`);
  ctx.reply(`Received: ${msg}\n\nBot is working! Messages will be forwarded to Hermes agent.`);
});

bot.catch((err) => {
  console.error("Bot error:", err);
});

console.log("Starting Hermes Telegram bot...");
await bot.start();
console.log("Bot is running!");

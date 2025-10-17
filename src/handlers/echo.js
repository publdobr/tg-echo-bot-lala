module.exports = function registerEchoHandler(bot) {
  // Echo only text messages; ignore other message types gracefully
  bot.on('text', (ctx) => {
    const text = ctx.message?.text || '';
    if (!text.trim()) return;
    return ctx.reply(`Эхо-питер: ${text} — сказано достойно, мать его.`);
  });

  // Avoid crashes on non-text updates
  bot.on('message', (ctx, next) => {
    // Non-text messages are acknowledged by doing nothing
    return next();
  });
};



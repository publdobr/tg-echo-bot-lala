module.exports = function registerHelpHandler(bot) {
  bot.help((ctx) => {
    const helpText = [
      'Командос диспониблес:',
      '/start — салюдо и презентасьон.',
      '/help — эстa айуда корта.',
      'Эскриве курьос тексто — йо асерэ эхо-репита.'
    ].join('\n');
    return ctx.reply(helpText);
  });
};



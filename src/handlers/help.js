module.exports = function registerHelpHandler(bot) {
  bot.help((ctx) => {
    const helpText = [
      'Что я умею, по-простому и без поз: ',
      '/start — поздороваемся как интеллигенты под промозглым небом.',
      '/help — эта справка, краткая, как питерский день.',
      'Напишите любой текст — я эхо-отвечу, с нужной долей сарказма.'
    ].join('\n');
    return ctx.reply(helpText);
  });
};



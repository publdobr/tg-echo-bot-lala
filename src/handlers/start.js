module.exports = function registerStartHandler(bot) {
  bot.start((ctx) => {
    const firstName = ctx.from?.first_name || 'друг';
    return ctx.reply(
      `Ола, ${firstName}! Йо сои эхо-бот. Эскриве ме ло ке кисас — йо те репито тал куаль, сини проблемас.`
    );
  });
};



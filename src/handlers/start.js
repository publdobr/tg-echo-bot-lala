module.exports = function registerStartHandler(bot) {
  bot.start((ctx) => {
    const firstName = ctx.from?.first_name || 'друг';
    return ctx.reply(
      `Приветствую, ${firstName}. Петербург сыр и прекрасен, как редкая книга после дождя. Пиши, чёрт возьми, — обсудим что угодно, высокохудожественно и без лишней скромности.`
    );
  });
};



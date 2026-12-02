export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET") {
      return new Response("TRADING AI PRO - SISTEMA ACTIVO");
    }

    if (request.method === "POST" && url.pathname === "/telegram") {
      const update = await request.json();
      const message = update.message;

      if (!message || !message.text) {
        return new Response("OK");
      }

      const chatId = message.chat.id;
      const command = message.text.toLowerCase();

      let reply = "TRADING AI PRO está conectado.";

      if (command === "/start") {
        reply = "🚀 TRADING AI PRO\n\nSistema iniciado.\n\nComandos:\n/status - Estado del sistema\n/analizar - Análisis M1";
      } else if (command === "/status") {
        reply = "✅ TRADING AI PRO está funcionando.";
      } else if (command === "/analizar") {
        reply = "📊 Analizador M1 iniciado. Próximo paso: conectar datos de mercado.";
      }

      await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: reply
          })
        }
      );

      return new Response("OK");
    }

    return new Response("TRADING AI PRO");
  }
};

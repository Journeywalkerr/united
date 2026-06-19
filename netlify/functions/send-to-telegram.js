exports.handler = async function(event) {
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    console.error("❌ Missing Telegram credentials");
    return { statusCode: 500, body: "Config missing" };
  }

  try {
    const payload = JSON.parse(event.body);
    const message = payload.message;

    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: 'HTML'
      })
    });

    const result = await response.json();
    console.log("✅ Telegram sent");

    return { statusCode: 200, body: "Sent" };
  } catch (err) {
    console.error("❌ Error:", err);
    return { statusCode: 500, body: err.message };
  }
};
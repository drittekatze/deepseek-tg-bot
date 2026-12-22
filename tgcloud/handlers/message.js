import { api } from 'sdk';
import { askDeepSeek } from '../lib/deepseek.js';

export default async function (message) {
  if (!message.text) return;

  try {
    await api.sendChatAction({
      chat_id: message.chat.id,
      action: "typing"
    });
  } catch (e) {}

  try {
    const reply = await askDeepSeek(message.text);
    await api.sendMessage({
      chat_id: message.chat.id,
      text: reply
    });
  } catch (err) {
    await api.sendMessage({
      chat_id: message.chat.id,
      text: "Ошибка при обращении к ИИ: " + err.message
    });
  }
}

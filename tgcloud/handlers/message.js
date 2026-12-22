import { api } from 'sdk';

export default async function (message) {
  if (!message.text) return;
  await api.sendMessage({
    chat_id: message.chat.id,
    text: "Эхо: " + message.text
  });
}

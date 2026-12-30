export default {
  command: ['ping'],
  category: 'info',
  guard: ({ isAdmin }) => true,
  async handler({ sock, chat, msg }) {
    await sock.sendMessage(chat, { text: 'pong' }, { quoted: msg })
  }
}

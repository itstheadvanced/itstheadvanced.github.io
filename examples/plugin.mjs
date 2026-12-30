export default {
  command: ['ping'],
  category: 'info',
  description: 'Latency check',
  async run({ sock, msg, chat }) {
    const started = Date.now()
    await sock.sendMessage(chat, { text: 'pong' }, { quoted: msg })
    console.log('ping ms', Date.now() - started)
  }
}

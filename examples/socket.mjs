import makeWASocket, { useMultiFileAuthState, DisconnectReason } from '@itstheadvanced/baileys'

const { state, saveCreds } = await useMultiFileAuthState('./auth')

const sock = makeWASocket({
  auth: state,
  browser: ['advanced', 'Chrome', '1.0.0'],
  syncFullHistory: false
})

sock.ev.on('creds.update', saveCreds)

sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
  if (connection === 'open') console.log('connected')
  if (connection === 'close') {
    const code = lastDisconnect?.error?.output?.statusCode
    if (code !== DisconnectReason.loggedOut) console.log('reconnect', code)
  }
})

sock.ev.on('messages.upsert', async ({ messages }) => {
  const msg = messages[0]
  if (!msg.message || msg.key.fromMe) return
  const text = msg.message.conversation || msg.message.extendedTextMessage?.text || ''
  if (text === '.ping') {
    await sock.sendMessage(msg.key.remoteJid, { text: 'pong' }, { quoted: msg })
  }
})

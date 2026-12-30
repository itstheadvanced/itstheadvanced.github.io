import makeWASocket, { useMultiFileAuthState, DisconnectReason } from '@itstheadvanced/baileys'

const { state, saveCreds } = await useMultiFileAuthState('./auth')

const sock = makeWASocket({
  auth: state,
  browser: ['advanced', 'Chrome', '1.0.0'],
  syncFullHistory: false,
  markOnlineOnConnect: false,
  retryRequestDelayMs: 250
})

sock.ev.on('creds.update', saveCreds)
sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
  if (connection === 'open') console.log('connected')
  if (connection === 'close' && lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut) {
    console.log('reconnect scheduled')
  }
})

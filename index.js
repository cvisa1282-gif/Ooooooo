const makeWASocket = require('@whiskeysockets/baileys').default;
const { useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('🤖 Bot en ligne !'));

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('auth');

    const sock = makeWASocket({
        auth: state,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        browser: ['Ubuntu', 'Chrome', '20.0.0'],
        connectTimeoutMs: 60000,
        defaultQueryTimeoutMs: 60000,
        keepAliveIntervalMs: 30000,
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, pairingCode } = update;

        if (pairingCode) {
            console.log('\n🔑 PAIRING CODE :', pairingCode);
            console.log('➡️ Utilise ce code dans WhatsApp\n');
        }

        if (connection === 'open') {
            console.log('✅ BOT CONNECTÉ AVEC SUCCÈS !');
        }

        if (connection === 'close') {
            console.log('❌ Connexion fermée. Tentative de reconnexion dans 5s...');
            setTimeout(startBot, 5000);
        }
    });

    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        if (!msg.key.fromMe) {
            const text = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '';
            if (text.toLowerCase() === 'ping') {
                await sock.sendMessage(msg.key.remoteJid, { text: 'Pong ✅' });
            }
        }
    });
}

startBot();

app.listen(PORT, () => console.log(`🚀 Serveur sur port ${PORT}`));

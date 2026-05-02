const makeWASocket = require('@whiskeysockets/baileys').default;
const { useMultiFileAuthState } = require('@whiskeysockets/baileys');
const pino = require('pino');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('🤖 Bot WhatsApp - Pairing Code activé'));

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('auth');

    const sock = makeWASocket({
        auth: state,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        browser: ['Chrome', 'Windows', '10.0.0'],
        connectTimeoutMs: 60000,
        pairingCode: true,                    // Force Pairing Code
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        console.log('📡 Connection update:', update.connection || 'unknown');

        if (update.pairingCode) {
            console.log('\n🔑 ======================');
            console.log('🔑 PAIRING CODE :', update.pairingCode);
            console.log('🔑 ======================\n');
            console.log('→ Ouvre WhatsApp → Appareils liés → Saisir code manuellement');
        }

        if (update.connection === 'open') {
            console.log('✅ BOT CONNECTÉ AVEC SUCCÈS !');
        }

        if (update.connection === 'close') {
            console.log('❌ Connexion fermée, reconnexion dans 8s...');
            setTimeout(startBot, 8000);
        }
    });

    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        if (!msg.key.fromMe) {
            const text = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '';
            if (text.toLowerCase() === 'ping') {
                await sock.sendMessage(msg.key.remoteJid, { text: 'Pong! Bot actif sur Render' });
            }
        }
    });
}

startBot();

app.listen(PORT, () => console.log(`🚀 Serveur sur port ${PORT}`));

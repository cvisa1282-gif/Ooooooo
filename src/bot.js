const makeWASocket = require('@whiskeysockets/baileys').default;
const { useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const pino = require('pino');
const path = require('path');
const fs = require('fs');

let sock;
let pairingCode = null;
let status = 'disconnected';
const commands = new Map();

async function loadCommands() {
    const commandsPath = path.join(__dirname, 'commands');
    if (!fs.existsSync(commandsPath)) return;

    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    for (const file of commandFiles) {
        const command = require(path.join(commandsPath, file));
        if (command.name && command.execute) {
            commands.set(command.name, command);
            console.log(`📦 Commande chargée : ${command.name}`);
        }
    }
}

async function startBot() {
    const { state, saveCreds } = await useMultiFileAuthState('auth');

    sock = makeWASocket({
        auth: state,
        logger: pino({ level: 'silent' }),
        printQRInTerminal: false,
        browser: ['Chrome', 'Windows', '10.0.0'],
        connectTimeoutMs: 60000,
        pairingCode: true,
    });

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect, pairingCode: code } = update;

        if (code) {
            pairingCode = code;
            console.log('\n🔑 PAIRING CODE :', pairingCode);
        }

        if (connection === 'close') {
            status = 'disconnected';
            const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log('❌ Connexion fermée. Reconnexion...', shouldReconnect);
            if (shouldReconnect) startBot();
        } else if (connection === 'open') {
            status = 'connected';
            pairingCode = null;
            console.log('✅ BOT CONNECTÉ AVEC SUCCÈS !');
        }
    });

    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        if (!msg.key.fromMe && msg.message) {
            const text = msg.message?.conversation || msg.message?.extendedTextMessage?.text || '';
            const prefix = '/';

            if (text.startsWith(prefix)) {
                const args = text.slice(prefix.length).trim().split(/ +/);
                const commandName = args.shift().toLowerCase();

                const command = commands.get(commandName);
                if (command) {
                    try {
                        await command.execute(sock, msg, args, commands);
                    } catch (error) {
                        console.error(`Erreur lors de l'exécution de la commande ${commandName}:`, error);
                        await sock.sendMessage(msg.key.remoteJid, { text: "Il y a eu une erreur lors de l'exécution de cette commande." });
                    }
                }
            } else if (text.toLowerCase() === 'ping') {
                // Fallback for the original ping command
                await sock.sendMessage(msg.key.remoteJid, { text: 'Pong! Bot actif sur Render' });
            }
        }
    });

    return sock;
}

module.exports = {
    startBot,
    getStatus: () => ({ status, pairingCode }),
    getCommands: () => Array.from(commands.keys())
};
loadCommands();

module.exports = {
    name: 'ping',
    description: 'Vérifie si le bot est en ligne.',
    async execute(sock, msg, args) {
        await sock.sendMessage(msg.key.remoteJid, { text: 'Pong! 🏓' });
    }
};

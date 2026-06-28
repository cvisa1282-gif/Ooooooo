module.exports = {
    name: 'info',
    description: 'Affiche des informations sur le bot.',
    async execute(sock, msg, args) {
        const info = `🤖 *Mon WhatsApp Bot*
🚀 Version: 1.0.0
🛠 Développé avec Baileys & Express
📈 Status: Connecté`;
        await sock.sendMessage(msg.key.remoteJid, { text: info });
    }
};

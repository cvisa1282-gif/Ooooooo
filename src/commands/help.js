module.exports = {
    name: 'help',
    description: 'Affiche la liste des commandes disponibles.',
    async execute(sock, msg, args, commands) {
        let helpText = '📋 *Commandes disponibles :*\n\n';
        commands.forEach((command, name) => {
            helpText += `*/${name}* : ${command.description || 'Pas de description'}\n`;
        });
        await sock.sendMessage(msg.key.remoteJid, { text: helpText });
    }
};

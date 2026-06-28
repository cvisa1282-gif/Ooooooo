const { startBot, getStatus, getCommands } = require('./bot');
const createServer = require('./server');

async function main() {
    try {
        console.log('🤖 Démarrage du bot...');
        await startBot();

        console.log('🌐 Démarrage du serveur...');
        createServer({ getStatus, getCommands });

    } catch (error) {
        console.error('❌ Erreur lors du démarrage de l\'application:', error);
        process.exit(1);
    }
}

main();

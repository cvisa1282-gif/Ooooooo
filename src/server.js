const express = require('express');
const path = require('path');

function createServer(bot) {
    const app = express();
    const PORT = process.env.PORT || 3000;

    app.use(express.static(path.join(__dirname, '../public')));

    app.get('/status', (req, res) => {
        res.json(bot.getStatus());
    });

    app.get('/api/commands', (req, res) => {
        res.json(bot.getCommands());
    });

    app.listen(PORT, () => {
        console.log(`🚀 Serveur démarré sur le port ${PORT}`);
    });

    return app;
}

module.exports = createServer;

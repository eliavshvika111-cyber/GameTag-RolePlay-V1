require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// הבוט משתמש בפורט שהפאנל נותן (בדרך כלל 3000 או מה שמוגדר ב-Allocations)
const PORT = process.env.PORT || 3000;

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

app.get('/avatar/:id', async (req, res) => {
    try {
        const user = await client.users.fetch(req.params.id);
        const avatarUrl = user.displayAvatarURL({ extension: 'png', size: 256 });
        res.redirect(avatarUrl);
    } catch (err) {
        res.redirect('https://cdn.discordapp.com/embed/avatars/0.png');
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Avatar server running on port ${PORT}`);
});

client.login(process.env.DISCORD_TOKEN);
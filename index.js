const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const { Client, GatewayIntentBits } = require("discord.js");

const BOT_TOKEN = "MTQ2NDQ0MjgyODc1Mzk5Nzg1NA.G6d6Kb.5wBZ5KvuyzI5FuEgmnLvmgg2IsNHDCHTL-7SB0";
const PORT = 5031;

const app = express();
app.use(cors());

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`🤖 Bot logged in as ${client.user.tag}`);
});

app.get("/avatar/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    const r = await fetch(`https://discord.com/api/v10/users/${userId}`, {
      headers: {
        Authorization: `Bot ${BOT_TOKEN}`
      }
    });

    if (!r.ok) throw new Error("Discord API Error");

    const user = await r.json();

    if (!user.avatar) {
      return res.redirect("https://cdn.discordapp.com/embed/avatars/0.png");
    }

    const ext = user.avatar.startsWith("a_") ? "gif" : "png";

    res.redirect(
      `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=256`
    );
  } catch (err) {
    res.redirect("https://cdn.discordapp.com/embed/avatars/0.png");
  }
});

app.listen(PORT, () => {
  console.log(`🌐 Avatar server running on port ${PORT}`);
});

client.login(BOT_TOKEN);

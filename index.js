require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages]
});

// Interval 2 jam = 2 * 60 * 60 * 1000
const INTERVAL_2_JAM = 2 * 60 * 60 * 1000;

client.once("ready", async () => {
    console.log(`Bot login sebagai ${client.user.tag}`);

    let channel;

    try {
        channel = await client.channels.fetch(process.env.CHANNEL_ID);
        console.log("Channel ditemukan:", channel.name);
    } catch (err) {
        console.log("Channel tidak ditemukan:", err);
        return; // stop supaya bot tidak error
    }

    // Kirim pesan langsung saat bot hidup
    channel.send("✨ Dukung kami dengan donasi: https://saweria.co/metoostudio");

    // Loop setiap 2 jam
    setInterval(() => {
        channel.send("✨ Jangan lupa dukung kami dengan donasi: https://saweria.co/metoostudio");
    }, INTERVAL_2_JAM);
});

client.login(process.env.TOKEN);

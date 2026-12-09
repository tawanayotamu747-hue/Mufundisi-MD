const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('Bot is ready!');
});

client.on('message', async (msg) => {
    if (msg.body === '!hi') {
        msg.reply('Hello bro! I am your bot 🤖\n\nby mufundisi');
    }
    if (msg.body === '!menu') {
        msg.reply('Commands:\n!hi - Say hello\n!menu - Show menu\n\nby mufundisi');
    }
});

client.initialize();

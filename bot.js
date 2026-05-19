const {
 default: makeWASocket,
 useMultiFileAuthState
} = require("@whiskeysockets/baileys")

async function startBot() {

 const { state, saveCreds } =
 await useMultiFileAuthState("./auth")

 const sock = makeWASocket({
   auth: state
 })

 sock.ev.on("creds.update", saveCreds)

 sock.ev.on("messages.upsert", async ({ messages }) => {

   const msg = messages[0]

   if (!msg.message) return

   const text =
   msg.message.conversation ||
   msg.message.extendedTextMessage?.text

   const from = msg.key.remoteJid

   // Ping command
   if (text === ".ping") {

     await sock.sendMessage(from, {
       text: "Bot is online ✅"
     })

   }

 })

}

startBot()

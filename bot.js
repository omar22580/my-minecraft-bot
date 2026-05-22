const mineflayer = require('mineflayer')

// إعدادات البوت - غير البيانات هنا بما يناسب سيرفرك
const botOptions = {
  host: 'OOMMAARR22580.aternos.me', // ضع هنا رابط سيرفر أترنوس الخاص بك
  port: 15329,                   // اترك المنفذ كما هو
  username: 'Water_AFK_Bot'      // اسم البوت الذي تريده داخل اللعبة
}

function startBot() {
  const bot = mineflayer.createBot(botOptions)

  bot.on('spawn', () => {
    console.log(`[+] البوت دخل السيرفر بنجاح! خذه الآن وضعه في مجرى المياه.`);
	bot.physics.enabled = true // هذا السطر يجعل الماء يحركه!    

    // يرسل رسالة في الشات كل 8 دقائق لتجنب طرد أترنوس
    setInterval(() => {
      bot.chat('KeepAlive..' + Math.floor(Math.random() * 100))
    }, 300000) 
  })

  // إعادة الاتصال التلقائي إذا أقفل السيرفر أو طرد البوت
  bot.on('end', () => {
    console.log('[-] انفصل البوت. سيعيد المحاولة بعد 15 ثانية...')
    setTimeout(startBot, 15000)
  })

  bot.on('error', (err) => {
    console.log('[-] حدث خطأ:', err.message)
  })
}

startBot()
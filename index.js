import TelegramBot from "node-telegram-bot-api";
import { config } from "dotenv";
import { onStart } from "./src/onStart.js";
import { onCourses } from "./src/onCourses.js";
import mongoose from "mongoose";
config();

const TOKEN = process.env.BOT_TOKEN;
const bot = new TelegramBot(TOKEN, { polling: true });


let usersData = [];


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected successfully..."))
  .catch(() => console.log("DB connection failed!"));


bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  const firstName = msg.chat.first_name;

  
  if (text === "/start" || text === "Asosiy menyuga qaytish") {
   onStart(chatId, firstName);
  } else if (text == "📚 Kurslar") {
    onCourses(chatId)
      }

  else if (text === "ℹ️ Markaz haqida") {
    bot.sendMessage(chatId, "📍 Bizning o‘quv markaz joylashuvi:");
    bot.sendLocation(chatId, 41.3867491, 60.3624115);
  }

  // ========= Ro‘yxatdan o‘tish =========
  else if (text === "✍️ Ro‘yxatdan o‘tish") {
    const userExists = usersData.some((user) => user.chatId === chatId);

    if (!userExists) {
      usersData.push({
        chatId,
        firstName,
        admin: false,
      });

      bot.sendMessage(chatId, `Tabriklaymiz, siz ro‘yxatdan o‘tdingiz! ✅`);
    } else {
      bot.sendMessage(chatId, `Siz allaqachon ro‘yxatdan o‘tgansiz ❗️`);
    }
  }


  else if (text === "💬 Fikr bildirish") {
    bot.sendMessage(chatId, "Fikringizni yozib yuboring:");
  }


  else if (text === "❓ Yordam") {
    bot.sendMessage(
      chatId,
      "Yordam bo‘limi:\n- Ro‘yxatdan o‘tish\n- Fikr bildirish\n- Savollar uchun murojaat qiling"
    );
  }

  else {
    bot.sendMessage(
      chatId,
      `
⚠️ Kechirasiz, sizning xabaringizni tushunmadim.

Iltimos, /start tugmasini bosing 👇
      `,
      {
        reply_markup: {
          keyboard: [[{ text: "Asosiy menyuga qaytish" }]],
          resize_keyboard: true,
        },
      }
    );
  }
});


bot.on("callback_query", (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  if (data === "course_english") {
    bot.sendMessage(
      chatId,
      `
🇺🇸 *Ingliz tili kursi*  
— Darajalar: Beginner → Advanced  
— Haftasiga: 3 ta dars  
— Dars davomiyligi: 1.5 soat  
— Narx: *350 000 so‘m*

📆 Jadval:
• Du — Cho — Pa  
• Sa — Ya
      `,
      { parse_mode: "Markdown" }
    );
  }

  if (data === "course_rus") {
    bot.sendMessage(
      chatId,
      `
🇷🇺 *Rus tili kursi*  
— Grammatika + Suhbat  
— Haftasiga: 3 ta dars  
— 1.5 soat  
— Narx: *350 000 so‘m*
      `,
      { parse_mode: "Markdown" }
    );
  }

  if (data === "course_turk") {
    bot.sendMessage(
      chatId,
      `
🇹🇷 *Turk tili kursi*  
— Grammatika + amaliy mashg'ulot  
— 3 ta dars  
— 1.5 soat  
— Narx: *350 000 so‘m*
      `,
      { parse_mode: "Markdown" }
    );
  }

  if (data === "course_dasturlash") {
    bot.sendMessage(
      chatId,
      `
💻 *Dasturlash (Python + Web)*  
— Haftasiga 3 ta dars  
— 2 soat  
— Narx: *500 000 so‘m*

📆 Jadval:
• Du — Cho — Pa
      `,
      { parse_mode: "Markdown" }
    );
  }

  if (data === "course_dizayn") {
    bot.sendMessage(
      chatId,
      `
🎨 *Grafik dizayn*  
— 3 ta dars  
— 2 soat  
— Narx: *400 000 so‘m*
      `,
      { parse_mode: "Markdown" }
    );
  }
});

console.log("Bot ishga tushdi...");

export { bot };

import os
import json
import telebot
from telebot import apihelper
from dotenv import load_dotenv

load_dotenv()

bot = telebot.TeleBot(os.getenv("BOT_TOKEN"))

@bot.message_handler(commands=['start'])
def start(message):
    bot.send_message(message.chat.id, "Send me .md или .html file")


@bot.message_handler(content_types=["document"])
def handle_file(message):
    doc = message.document
    file_name = doc.file_name or ""

    lower = file_name.lower()
    if lower.endswith((".html", ".htm")):
        fmt = "html"
    elif lower.endswith((".md", ".markdown")):
        fmt = "markdown"
    else:
        bot.reply_to(message, "Send me .md или .html file")
        return

    file_info = bot.get_file(doc.file_id)
    downloaded = bot.download_file(file_info.file_path)
    content = downloaded.decode("utf-8")

    rich_message = {fmt: content}
    payload = {
        "chat_id": message.chat.id,
        "rich_message": json.dumps(rich_message),
    }
    apihelper._make_request(bot.token, "sendRichMessage", params=payload, method="post")


bot.infinity_polling()
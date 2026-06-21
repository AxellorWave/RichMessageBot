import os
import json
import telebot
from telebot import apihelper, types
from dotenv import load_dotenv

load_dotenv()

bot = telebot.TeleBot(os.getenv("BOT_TOKEN"))
WEBAPP_URL = os.getenv("WEBAPP_URL")


def send_rich_message(chat_id, fmt, content):
    rich_message = {fmt: content}
    payload = {
        "chat_id": chat_id,
        "rich_message": json.dumps(rich_message),
    }
    apihelper._make_request(bot.token, "sendRichMessage", params=payload, method="post")


@bot.message_handler(commands=['start'])
def start(message):
    markup = None
    if WEBAPP_URL:
        markup = types.ReplyKeyboardMarkup(resize_keyboard=True)
        markup.add(types.KeyboardButton(
            "✏️ Open editor",
            web_app=types.WebAppInfo(WEBAPP_URL),
        ))
    bot.send_message(
        message.chat.id,
        "Open the editor or send a .md / .html file",
        reply_markup=markup,
    )


@bot.message_handler(content_types=["web_app_data"])
def handle_web_app(message):
    data = json.loads(message.web_app_data.data)
    content = data.get("content", "")
    send_rich_message(message.chat.id, "markdown", content)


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
        bot.reply_to(message, "Send me a .md or .html file")
        return

    file_info = bot.get_file(doc.file_id)
    downloaded = bot.download_file(file_info.file_path)
    content = downloaded.decode("utf-8")

    send_rich_message(message.chat.id, fmt, content)


bot.infinity_polling()
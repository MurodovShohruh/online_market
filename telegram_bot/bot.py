# bot.py
import os
import sys
from dotenv import load_dotenv

# Django root: Online-market/
DJANGO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if DJANGO_ROOT not in sys.path:
    sys.path.insert(0, DJANGO_ROOT)

# ✅ .env ni django.setup() DAN OLDIN yuklaymiz
load_dotenv(os.path.join(DJANGO_ROOT, ".env"))

# ✅ Endi django.setup() ishlaydi
import django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

# Endi modellarni import qilsa bo'ladi
from accounts.models import Accounts, OTPCode
import telebot
from telegram_bot.keyboards import phone_number_button
from accounts.data_db import verification

TOKEN = "8402850872:AAHvodpNWJWgU3JeP80LDSJcIFaLApguHZw"
bot = telebot.TeleBot(TOKEN)

db_users = Accounts.objects.all()

print("🤖 Bot ishga tushdi!")

db_verify = verification.VerificationService()

@bot.message_handler(commands=['start'])
def verify_command(message):
    chat_id = message.chat.id
    bot.send_message(
        chat_id,
        "📱 Saytda ro'yxatdan o'tgan telefon raqamingizni yuboring:\n"
        "Misol: +998901234567",
        reply_markup=phone_number_button()   # contact share tugmasi
    )
    bot.register_next_step_handler(message, handle_verify_phone)

def handle_verify_phone(message):
    chat_id = message.chat.id
    phone = None

    # Contact yuborsa
    if message.content_type == "contact":
        phone = message.contact.phone_number
    # Matn yozsa
    elif message.content_type == "text":
        phone = message.text.strip()

    if not phone:
        bot.send_message(chat_id, "❌ Telefon raqam noto'g'ri")
        return

    # Code yaratish
    code = db_verify.create_code_by_phone(
        phone=phone,
        telegram_id=chat_id
    )

    if not code:
        bot.send_message(
            chat_id,
            "❌ Bu telefon raqam saytda topilmadi.\n"
            "Avval saytda ro'yxatdan o'ting."
        )
        return

    bot.send_message(
        chat_id,
        f"🔐 Sizning tasdiqlash codingiz:\n\n"
        f"<code>{code}</code>\n\n"
        f"⏰ Code 10 daqiqa davomida amal qiladi.\n"
        f"Shu codeni saytga kiriting.",
        parse_mode="HTML"
    )

    verify_command(message)

bot.polling(none_stop=True)
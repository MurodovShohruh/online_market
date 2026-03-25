import random
import string
from rest_framework_simplejwt.tokens import RefreshToken
import random
import string
import logging
import os
import requests


def generate_otp_code(length=6):
    """6 xonali raqamli OTP kod yaratish"""
    return ''.join(random.choices(string.digits, k=length))


def get_tokens_for_user(user):
    """JWT access va refresh token yaratish"""
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }

logger = logging.getLogger(__name__)


def generate_otp_code(length: int = 6) -> str:
    """6 xonali tasodifiy raqamli kod yaratish"""
    return ''.join(random.choices(string.digits, k=length))


def send_otp_via_telegram(chat_id: int, code: str, user_name: str = '') -> bool:
    """
    Telegram Bot API orqali OTP kod yuborish
    Bu funksiya agar foydalanuvchi telegram chat_id ni bog'lagan bo'lsa ishlatiladi
    """
    bot_token = os.getenv('TELEGRAM_BOT_TOKEN')
    if not bot_token:
        logger.error("TELEGRAM_BOT_TOKEN o'rnatilmagan")
        return False

    message = (
        f"🔐 Online Market - Tasdiqlash Kodi\n\n"
        f"Sizning kodingiz: <b>{code}</b>\n\n"
        f"⏰ Kod 10 daqiqa ichida amal qiladi.\n"
        f"🚫 Kodni hech kimga bermang!"
    )

    url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
    payload = {
        'chat_id': chat_id,
        'text': message,
        'parse_mode': 'HTML'
    }

    try:
        response = requests.post(url, json=payload, timeout=10)
        if response.status_code == 200:
            logger.info(f"OTP yuborildi: chat_id={chat_id}")
            return True
        else:
            logger.error(f"Telegram xatosi: {response.text}")
            return False
    except requests.RequestException as e:
        logger.error(f"Telegram so'rov xatosi: {e}")
        return False


def format_phone(phone: str) -> str:
    """Telefon raqamini formatlash: +998901234567 -> +998 90 123 45 67"""
    if len(phone) == 13 and phone.startswith('+998'):
        return f"+998 {phone[4:6]} {phone[6:9]} {phone[9:11]} {phone[11:13]}"
    return phone
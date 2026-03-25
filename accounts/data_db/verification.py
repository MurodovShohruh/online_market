# data_db/verification.py
from django.utils import timezone
from datetime import timedelta
from accounts.models import OTPCode, Accounts


class VerificationService:

    def create_code(self, telegram_id: int) -> str | None:
        """
        Bot chaqiradi — telegram_id bo'yicha user topadi,
        code yaratadi va DBga saqlaydi.
        Returns: code (str) yoki None (user topilmasa)
        """
        # telegram_chat_id bo'yicha userni topish
        try:
            otp = OTPCode.objects.filter(
                telegram_chat_id=telegram_id,
                is_used=False
            ).latest('created_at')
            user = otp.user
        except OTPCode.DoesNotExist:
            return None

        # Eski codelarni o'chirish
        OTPCode.objects.filter(
            user=user,
            is_used=False
        ).delete()

        # Yangi code yaratish
        code = OTPCode.generate_code()
        OTPCode.objects.create(
            user=user,
            code=code,
            telegram_chat_id=telegram_id,
            expires_at=timezone.now() + timedelta(minutes=10)
        )
        return code

    def create_code_by_phone(self, phone: str, telegram_id: int) -> str | None:
        """
        Foydalanuvchi botga telefon raqamini yuborsa,
        shu raqam bo'yicha user topib code yaratadi.
        """
        try:
            user = Accounts.objects.get(phone=phone)
        except Accounts.DoesNotExist:
            return None

        # Eski codelarni o'chirish
        OTPCode.objects.filter(user=user, is_used=False).delete()

        # Yangi code
        code = OTPCode.generate_code()
        OTPCode.objects.create(
            user=user,
            code=code,
            telegram_chat_id=telegram_id,
            expires_at=timezone.now() + timedelta(minutes=10)
        )
        return code
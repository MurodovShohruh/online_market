import re
from django.conf import settings
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models
from django.utils import timezone
from datetime import timedelta
import random


def normalize_phone(phone: str) -> str:
    """Normalize phone to +998XXXXXXXXX format."""
    if not phone:
        return phone
    phone = str(phone).strip()
    # remove spaces and common separators
    phone = re.sub(r'[\s\-()]+', '', phone)
    if phone.startswith('998') and not phone.startswith('+'):
        phone = f'+{phone}'
    return phone


def validate_phone(phone: str) -> str:
    phone = normalize_phone(phone)
    pattern = r'^\+998\d{9}$'
    if not re.match(pattern, phone):
        raise ValueError("Telefon raqami +998XXXXXXXXX formatida bo'lishi kerak")
    return phone


class UserRole(models.TextChoices):
    BUYER = 'buyer', 'Foydalanuvchi'
    SELLER = 'seller', 'Sotuvchi'
    ADMIN = 'admin', 'Admin'


class UserManager(BaseUserManager):
    def create_user(self, phone, password=None, **extra_fields):
        if not phone:
            raise ValueError('Telefon raqami kiritilishi shart')

        phone = validate_phone(phone)
        extra_fields.setdefault('role', UserRole.BUYER)
        user = self.model(phone=phone, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, phone, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('role', UserRole.ADMIN)
        extra_fields.setdefault('is_verified', True)
        extra_fields.setdefault('first_name', 'Admin')
        extra_fields.setdefault('last_name', 'User')
        return self.create_user(phone, password, **extra_fields)


class Accounts(AbstractBaseUser, PermissionsMixin):
    phone = models.CharField(max_length=20, unique=True, verbose_name='Telefon raqami')
    first_name = models.CharField(max_length=100, verbose_name='Ism')
    last_name = models.CharField(max_length=100, verbose_name='Familiya')
    role = models.CharField(
        max_length=10,
        choices=UserRole.choices,
        default=UserRole.BUYER,
        verbose_name='Rol'
    )
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True, verbose_name='Rasm')
    is_verified = models.BooleanField(default=False, verbose_name='Tasdiqlangan')
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = UserManager()

    USERNAME_FIELD = 'phone'
    REQUIRED_FIELDS = ['first_name', 'last_name']

    class Meta:
        verbose_name = 'Foydalanuvchi'
        verbose_name_plural = 'Foydalanuvchilar'
        db_table = 'accounts_user'

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.phone})"

    def save(self, *args, **kwargs):
        if self.phone:
            self.phone = normalize_phone(self.phone)
        super().save(*args, **kwargs)

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"

    @property
    def is_seller(self):
        return self.role == UserRole.SELLER

    @property
    def is_buyer(self):
        return self.role == UserRole.BUYER


class OTPCode(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='otp_codes')
    code = models.CharField(max_length=6)
    telegram_chat_id = models.BigIntegerField(null=True, blank=True, verbose_name='Telegram Chat ID')
    is_used = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField(verbose_name='Tugash vaqti')

    def __str__(self):
        return f"{self.user} - {self.code}"

    @staticmethod
    def generate_code():
        return str(random.randint(100000, 999999))

    def is_expired(self):
        return timezone.now() > self.expires_at
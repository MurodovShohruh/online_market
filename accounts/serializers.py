from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import OTPCode

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8, style={'input_type': 'password'})
    password_confirm = serializers.CharField(write_only=True, style={'input_type': 'password'})

    class Meta:
        model = User
        fields = ['phone', 'first_name', 'last_name', 'password', 'password_confirm', 'role']
        extra_kwargs = {
            'role': {'required': False}
        }

    def validate_phone(self, value):
        # +998XXXXXXXXX formatini tekshirish
        value = value.strip()
        if value.startswith('998'):
            value = f'+{value}'

        import re
        pattern = r'^\+998[0-9]{9}$'
        if not re.match(pattern, value):
            raise serializers.ValidationError(
                "Telefon raqami +998XXXXXXXXX formatida bo'lishi kerak"
            )
        return value

    def validate(self, attrs):
        if attrs['password'] != attrs.pop('password_confirm'):
            raise serializers.ValidationError({'password_confirm': 'Parollar mos kelmadi'})
        return attrs

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class LoginSerializer(serializers.Serializer):
    phone = serializers.CharField()
    password = serializers.CharField(style={'input_type': 'password'})

    def validate_phone(self, value):
        value = value.strip()
        # Allow users to enter phone numbers like 998901234567 or +998901234567
        if value.startswith('998'):
            value = f'+{value}'

        import re
        pattern = r'^\+998[0-9]{9}$'
        if not re.match(pattern, value):
            raise serializers.ValidationError(
                "Telefon raqami +998XXXXXXXXX formatida bo'lishi kerak"
            )
        return value

class TelegramConnectSerializer(serializers.Serializer):
    """Telegram bot bilan bog'lash uchun"""
    telegram_chat_id = serializers.IntegerField()
    code = serializers.CharField(max_length=6, min_length=6)

class ProfileSerializer(serializers.ModelSerializer):
    full_name = serializers.ReadOnlyField()
    role_display = serializers.CharField(source='get_role_display', read_only=True)

    class Meta:
        model = User
        fields = [
            'id', 'phone', 'first_name', 'last_name', 'full_name',
            'role', 'role_display', 'avatar', 'is_verified',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'phone', 'role', 'is_verified', 'created_at', 'updated_at']

class ProfileUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'avatar']

    def validate_first_name(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError("Ism kamida 2 ta harf bo'lishi kerak")
        return value.strip()

    def validate_last_name(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError("Familiya kamida 2 ta harf bo'lishi kerak")
        return value.strip()

class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(style={'input_type': 'password'})
    new_password = serializers.CharField(min_length=8, style={'input_type': 'password'})
    new_password_confirm = serializers.CharField(style={'input_type': 'password'})

    def validate(self, attrs):
        if attrs['new_password'] != attrs['new_password_confirm']:
            raise serializers.ValidationError({'new_password_confirm': 'Yangi parollar mos kelmadi'})
        return attrs

class VerifyTelegramOTPSerializer(serializers.Serializer):
    phone_number = serializers.CharField()
    code = serializers.CharField(max_length=6)

class OTPVerifySerializer(serializers.Serializer):
    phone_number = serializers.CharField()
    code = serializers.CharField(max_length=6)
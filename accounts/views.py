from drf_spectacular.utils import extend_schema, OpenApiResponse
from rest_framework.views import APIView
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate, get_user_model
from django.utils import timezone
from datetime import timedelta
from django.conf import settings
from .models import OTPCode
from .serializers import (
    RegisterSerializer, LoginSerializer, OTPVerifySerializer,
    ProfileSerializer, ProfileUpdateSerializer, ChangePasswordSerializer,
    VerifyTelegramOTPSerializer,
)
from .utils import generate_otp_code, get_tokens_for_user

User = get_user_model()

class RegisterView(APIView):
    """POST /api/auth/register/ - Telefon raqami orqali ro'yxatdan o'tish"""
    permission_classes = [AllowAny]

    @extend_schema(
        request=RegisterSerializer,
        responses={
            201: OpenApiResponse(description="Ro'yxatdan o'tildi"),
            400: OpenApiResponse(description="Xato ma'lumotlar"),
        }
    )
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            self._create_and_send_otp(user)

            return Response({
                'message': "Ro'yxatdan o'tdingiz! Telegram botdan tasdiqlang.",
                'phone': user.phone,
                'user_id': user.id,
            }, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def _create_and_send_otp(self, user):
        OTPCode.objects.filter(user=user, is_used=False).delete()
        code = generate_otp_code()
        expires_at = timezone.now() + timedelta(minutes=10)
        OTPCode.objects.create(
            user=user,
            code=code,
            expires_at=expires_at,
            telegram_chat_id=getattr(user, 'telegram_chat_id', None)
        )
        # TODO: Telegram botga yuborish (chat_id saqlanishi kerak bo'ladi)
        # send_otp_telegram.delay(getattr(user, 'telegram_chat_id', None), code)

class LoginView(APIView):
    """POST /api/auth/login/ - Telefon va parol bilan kirish"""
    permission_classes = [AllowAny]

    @extend_schema(
        request=LoginSerializer,
        responses={
            200: OpenApiResponse(description="Muvaffaqiyatli kirildi"),
            401: OpenApiResponse(description="Noto'g'ri ma'lumotlar"),
            403: OpenApiResponse(description="Akkaunt bloklangan"),
        }
    )
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            phone = serializer.validated_data['phone']
            password = serializer.validated_data['password']

            user = authenticate(request, username=phone, password=password)

            if not user:
                return Response(
                    {'error': "Telefon raqami yoki parol noto'g'ri"},
                    status=status.HTTP_401_UNAUTHORIZED
                )

            if not user.is_active:
                return Response(
                    {'error': 'Akkaunt bloklangan'},
                    status=status.HTTP_403_FORBIDDEN
                )

            tokens = get_tokens_for_user(user)

            return Response({
                'message': 'Muvaffaqiyatli kirdingiz',
                'tokens': tokens,
                'user': ProfileSerializer(user).data,
                'is_verified': user.is_verified
            }, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class VerifyTelegramCodeView(APIView):
    """Saytda foydalanuvchi codeni kiritadi → tasdiqlash"""
    permission_classes = [IsAuthenticated]

    def post(self, request):
        code = request.data.get('code', '').strip()

        # Validatsiya
        if not code or not code.isdigit() or len(code) != 6:
            return Response(
                {'error': "Code 6 raqamdan iborat bo'lishi kerak"},
                status=400
            )

        # OTPCode dan qidirish
        try:
            otp = OTPCode.objects.get(
                user=request.user,
                code=code,
                is_used=False
            )
        except OTPCode.DoesNotExist:
            return Response(
                {'error': 'Code noto\'g\'ri yoki allaqachon ishlatilgan'},
                status=404
            )

        # Muddat tekshirish
        if otp.is_expired():
            otp.delete()
            return Response(
                {'error': 'Code muddati tugagan. Botdan yangi code oling.'},
                status=400
            )

        # ✅ Tasdiqlash
        user = request.user
        user.is_verified = True
        user.save(update_fields=['is_verified'])

        otp.is_used = True
        otp.save(update_fields=['is_used'])

        return Response({
            'success': True,
            'message': 'Telegram muvaffaqiyatli tasdiqlandi!',
        })

class ProfileView(generics.RetrieveUpdateAPIView):
    """
    GET   /api/auth/profile/ - Profilni ko'rish
    PUT   /api/auth/profile/ - Profilni to'liq yangilash
    PATCH /api/auth/profile/ - Profilni qisman yangilash
    """
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return ProfileUpdateSerializer
        return ProfileSerializer

    def get_object(self):
        return self.request.user

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response({
            'message': 'Profil yangilandi',
            'user': ProfileSerializer(instance).data
        })


class ChangePasswordView(APIView):
    """POST /api/auth/change-password/"""
    permission_classes = [IsAuthenticated]

    @extend_schema(
        request=ChangePasswordSerializer,
        responses={
            200: OpenApiResponse(description="Parol o'zgartirildi"),
            400: OpenApiResponse(description="Joriy parol noto'g'ri"),
        }
    )
    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        if serializer.is_valid():
            user = request.user

            if not user.check_password(serializer.validated_data['old_password']):
                return Response(
                    {'error': "Joriy parol noto'g'ri"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            user.set_password(serializer.validated_data['new_password'])
            user.save()
            return Response(
                {'message': "Parol muvaffaqiyatli o'zgartirildi"},
                status=status.HTTP_200_OK
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LogoutView(APIView):
    """POST /api/auth/logout/"""
    permission_classes = [IsAuthenticated]

    @extend_schema(
        request=None,
        responses={
            200: OpenApiResponse(description="Chiqildi"),
            400: OpenApiResponse(description="Token noto'g'ri"),
        }
    )
    def post(self, request):
        refresh_token = request.data.get('refresh')
        if not refresh_token:
            return Response(
                {'error': 'Refresh token kiritilmadi'},
                status=status.HTTP_400_BAD_REQUEST
            )
        try:
            token = RefreshToken(refresh_token)
            token.blacklist()
            return Response(
                {'message': 'Muvaffaqiyatli chiqdingiz'},
                status=status.HTTP_200_OK
            )
        except Exception:
            return Response(
                {'error': "Token noto'g'ri yoki muddati tugagan"},
                status=status.HTTP_400_BAD_REQUEST
            )
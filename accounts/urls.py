from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views
from django.urls import path
from .views import VerifyTelegramCodeView

urlpatterns = [
    # Auth
    path('register/', views.RegisterView.as_view(), name='register'),
    path('login/', views.LoginView.as_view(), name='login'),
    path('logout/', views.LogoutView.as_view(), name='logout'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    path('verify-telegram/', VerifyTelegramCodeView.as_view()),
    
    path('profile/', views.ProfileView.as_view(), name='profile'),
    path('change-password/', views.ChangePasswordView.as_view(), name='change-password'),
]
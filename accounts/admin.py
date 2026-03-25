from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.utils.translation import gettext_lazy as _
from .models import Accounts, OTPCode


@admin.register(Accounts)
class UserAdmin(BaseUserAdmin):
    list_display = ['phone', 'full_name', 'role', 'is_verified', 'is_active', 'created_at']
    list_filter = ['role', 'is_verified', 'is_active', 'is_staff']
    search_fields = ['phone', 'first_name', 'last_name']
    ordering = ['-created_at']

    fieldsets = (
        (None, {'fields': ('phone', 'password')}),
        (_('Shaxsiy ma\'lumotlar'), {'fields': ('first_name', 'last_name', 'avatar')}),
        (_('Rol va holat'), {'fields': ('role', 'is_verified', 'is_active')}),
        (_('Huquqlar'), {'fields': ('is_staff', 'is_superuser', 'groups', 'user_permissions')}),
        (_('Sanalar'), {'fields': ('last_login', 'created_at', 'updated_at')}),
    )

    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('phone', 'first_name', 'last_name', 'role', 'password1', 'password2'),
        }),
    )

    readonly_fields = ['created_at', 'updated_at']


@admin.register(OTPCode)
class OTPCodeAdmin(admin.ModelAdmin):
    list_display = ['user', 'code', 'is_used', 'is_expired', 'created_at', 'expires_at']
    list_filter = ['is_used']
    search_fields = ['user__phone', 'code']
    readonly_fields = ['created_at']
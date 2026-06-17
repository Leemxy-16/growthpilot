from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import LoginEvent, User


@admin.register(User)
class GrowthPilotUserAdmin(UserAdmin):
    list_display = ("email", "role", "is_email_verified", "is_staff", "date_joined")
    list_filter = ("role", "is_email_verified", "is_staff", "is_active")
    search_fields = ("email", "first_name", "last_name")


@admin.register(LoginEvent)
class LoginEventAdmin(admin.ModelAdmin):
    list_display = ("user", "ip_address", "successful", "created_at")
    list_filter = ("successful", "created_at")

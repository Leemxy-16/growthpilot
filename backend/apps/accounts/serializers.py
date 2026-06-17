from django.contrib.auth import authenticate, password_validation
from django.utils import timezone
from datetime import timedelta
from rest_framework import serializers

from .models import User


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "email", "first_name", "last_name", "role", "is_email_verified", "two_factor_enabled"]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=12)
    business_name = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["id", "email", "password", "first_name", "business_name"]

    def validate_password(self, value):
        password_validation.validate_password(value)
        return value

    def create(self, validated_data):
        validated_data.pop("business_name")
        email = validated_data["email"].lower()
        user = User.objects.create_user(
            username=email,
            email=email,
            password=validated_data["password"],
            first_name=validated_data.get("first_name", ""),
        )
        return user


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    captcha_token = serializers.CharField(write_only=True, required=False, allow_blank=True)

    def validate(self, attrs):
        email = attrs["email"].lower()
        existing_user = User.objects.filter(email=email).first()
        if existing_user and existing_user.locked_until and existing_user.locked_until > timezone.now():
            raise serializers.ValidationError("Account is temporarily locked")

        user = authenticate(username=email, password=attrs["password"])
        if not user:
            if existing_user:
                existing_user.failed_login_attempts += 1
                if existing_user.failed_login_attempts >= 5:
                    existing_user.locked_until = timezone.now() + timedelta(minutes=15)
                existing_user.save(update_fields=["failed_login_attempts", "locked_until"])
            raise serializers.ValidationError("Invalid credentials")
        user.failed_login_attempts = 0
        user.locked_until = None
        user.last_login = timezone.now()
        user.save(update_fields=["failed_login_attempts", "locked_until", "last_login"])
        attrs["user"] = user
        return attrs

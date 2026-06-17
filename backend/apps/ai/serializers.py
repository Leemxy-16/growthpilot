from rest_framework import serializers

from .models import AIUsage


class AIUsageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AIUsage
        fields = "__all__"


class ContentGenerationSerializer(serializers.Serializer):
    content_type = serializers.ChoiceField(choices=["social", "email", "ad", "product", "landing_page", "blog"])
    prompt = serializers.CharField(max_length=4000)
    tone = serializers.CharField(max_length=80, default="professional")
    language = serializers.CharField(max_length=40, default="English")

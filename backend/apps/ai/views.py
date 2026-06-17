from rest_framework import permissions, response, throttling, viewsets
from rest_framework.views import APIView

from .models import AIUsage
from .serializers import AIUsageSerializer, ContentGenerationSerializer


class AIThrottle(throttling.ScopedRateThrottle):
    scope = "ai"


class AIUsageViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AIUsage.objects.select_related("organization").order_by("-created_at")
    serializer_class = AIUsageSerializer
    permission_classes = [permissions.IsAuthenticated]


class ContentGenerationView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    throttle_classes = [AIThrottle]

    def post(self, request):
        serializer = ContentGenerationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        return response.Response(
            {
                "title": f"{data['tone'].title()} {data['content_type'].replace('_', ' ')} draft",
                "content": "AI provider integration placeholder. Wire this service to OpenAI or Claude in production.",
                "language": data["language"],
            }
        )

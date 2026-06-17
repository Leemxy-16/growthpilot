from rest_framework import permissions, viewsets

from .models import Website
from .serializers import WebsiteSerializer


class WebsiteViewSet(viewsets.ModelViewSet):
    queryset = Website.objects.select_related("organization")
    serializer_class = WebsiteSerializer
    permission_classes = [permissions.IsAuthenticated]

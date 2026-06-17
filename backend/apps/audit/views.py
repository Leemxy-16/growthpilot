from rest_framework import permissions, viewsets

from .models import AuditEvent
from .serializers import AuditEventSerializer


class AuditEventViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AuditEvent.objects.select_related("actor", "organization").order_by("-created_at")
    serializer_class = AuditEventSerializer
    permission_classes = [permissions.IsAdminUser]

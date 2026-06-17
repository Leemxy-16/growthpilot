from rest_framework import permissions, viewsets

from .models import Metric
from .serializers import MetricSerializer


class MetricViewSet(viewsets.ModelViewSet):
    queryset = Metric.objects.select_related("organization").order_by("-recorded_at")
    serializer_class = MetricSerializer
    permission_classes = [permissions.IsAuthenticated]

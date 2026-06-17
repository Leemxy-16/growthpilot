from rest_framework import permissions, viewsets

from .models import Customer, Lead
from .serializers import CustomerSerializer, LeadSerializer


class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.select_related("organization")
    serializer_class = CustomerSerializer
    permission_classes = [permissions.IsAuthenticated]


class LeadViewSet(viewsets.ModelViewSet):
    queryset = Lead.objects.select_related("organization", "customer")
    serializer_class = LeadSerializer
    permission_classes = [permissions.IsAuthenticated]

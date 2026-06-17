from rest_framework import permissions, viewsets

from .models import Invoice, Quote
from .serializers import InvoiceSerializer, QuoteSerializer


class QuoteViewSet(viewsets.ModelViewSet):
    queryset = Quote.objects.select_related("organization", "customer")
    serializer_class = QuoteSerializer
    permission_classes = [permissions.IsAuthenticated]


class InvoiceViewSet(viewsets.ModelViewSet):
    queryset = Invoice.objects.select_related("organization", "customer")
    serializer_class = InvoiceSerializer
    permission_classes = [permissions.IsAuthenticated]

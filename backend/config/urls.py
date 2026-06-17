from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView

from apps.accounts.views import LoginView, RegisterView, UserViewSet
from apps.ai.views import AIUsageViewSet, ContentGenerationView
from apps.analytics.views import MetricViewSet
from apps.audit.views import AuditEventViewSet
from apps.billing.views import PlanViewSet, SubscriptionViewSet
from apps.crm.views import CustomerViewSet, LeadViewSet
from apps.invoicing.views import InvoiceViewSet, QuoteViewSet
from apps.organizations.views import OrganizationViewSet
from apps.websites.views import WebsiteViewSet

router = DefaultRouter()
router.register("users", UserViewSet, basename="users")
router.register("organizations", OrganizationViewSet, basename="organizations")
router.register("plans", PlanViewSet, basename="plans")
router.register("subscriptions", SubscriptionViewSet, basename="subscriptions")
router.register("ai-usage", AIUsageViewSet, basename="ai-usage")
router.register("customers", CustomerViewSet, basename="customers")
router.register("leads", LeadViewSet, basename="leads")
router.register("websites", WebsiteViewSet, basename="websites")
router.register("quotes", QuoteViewSet, basename="quotes")
router.register("invoices", InvoiceViewSet, basename="invoices")
router.register("metrics", MetricViewSet, basename="metrics")
router.register("audit-events", AuditEventViewSet, basename="audit-events")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/auth/register/", RegisterView.as_view(), name="register"),
    path("api/v1/auth/login/", LoginView.as_view(), name="login"),
    path("api/v1/auth/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/v1/ai/generate-content/", ContentGenerationView.as_view(), name="generate_content"),
    path("api/v1/", include((router.urls, "v1"), namespace="v1")),
]

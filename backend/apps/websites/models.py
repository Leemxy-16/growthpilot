from django.db import models


class Website(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE, related_name="websites")
    name = models.CharField(max_length=255)
    domain = models.CharField(max_length=255, blank=True)
    pages = models.JSONField(default=list)
    seo_settings = models.JSONField(default=dict)
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

from django.db import models


class Metric(models.Model):
    organization = models.ForeignKey("organizations.Organization", on_delete=models.CASCADE, related_name="metrics")
    key = models.CharField(max_length=80)
    value = models.DecimalField(max_digits=14, decimal_places=2)
    period = models.CharField(max_length=20, choices=[("daily", "Daily"), ("weekly", "Weekly"), ("monthly", "Monthly")])
    recorded_at = models.DateTimeField()

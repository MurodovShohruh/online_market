from django.db import models
from accounts.models import Accounts
from datetime import timedelta
from django.utils import timezone

class BlackList(models.Model):
    user = models.ForeignKey(Accounts, on_delete=models.CASCADE)
    reason = models.TextField()
    blocked_until = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.blocked_until:
            self.blocked_until = timezone.now() + timedelta(days=30)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.user.username
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Feedback(models.Model):

    name = models.CharField(max_length=100)
    role = models.CharField(max_length=100)

    image = models.URLField(
        max_length=500,
        blank=True,
        null=True
    )

    content = models.TextField()

    rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )

    created_at = models.DateTimeField(auto_now_add=True)

    is_approved = models.BooleanField(default=False)

    # qora ro'yxat
    is_blacklisted = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} - ⭐{self.rating}"
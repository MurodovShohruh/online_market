from rest_framework import serializers
from .models import Feedback


class FeedbackSerializer(serializers.ModelSerializer):

    class Meta:
        model = Feedback
        fields = "__all__"
        read_only_fields = ["created_at", "is_approved"]

from rest_framework import serializers
from .models import Feedback


class FeedbackSerializer(serializers.ModelSerializer):

    class Meta:
        model = Feedback
        fields = [
            "id",
            "name",
            "role",
            "image",
            "content",
            "rating",
            "created_at",
            "is_approved",
            "is_blacklisted"
        ]

        read_only_fields = ["created_at"]
from rest_framework import generics, permissions
from rest_framework.exceptions import PermissionDenied
from .models import Feedback
from .serializers import FeedbackSerializer


# Barcha feedbacklar (faqat approved)
class FeedbackListView(generics.ListAPIView):
    queryset = Feedback.objects.filter(is_approved=True)
    serializer_class = FeedbackSerializer


# Feedback yaratish
class FeedbackCreateView(generics.CreateAPIView):
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):

        # agar user qora ro'yxatda bo'lsa
        if Feedback.objects.filter(
            name=self.request.data.get("name"),
            is_blacklisted=True
        ).exists():
            raise PermissionDenied("Siz qora ro'yxatdasiz")

        serializer.save()


# Feedback update (faqat o'zini)
class FeedbackUpdateView(generics.UpdateAPIView):
    queryset = Feedback.objects.all()
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.AllowAny]


# Feedback delete
class FeedbackDeleteView(generics.DestroyAPIView):
    queryset = Feedback.objects.all()
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.AllowAny]
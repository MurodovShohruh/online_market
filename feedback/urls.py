from django.urls import path
from .views import FeedbackListView,FeedbackUpdateView, FeedbackDeleteView,FeedbackCreateView

urlpatterns = [

    path("feedbacks/", FeedbackListView.as_view()),
    path("feedback/create/", FeedbackCreateView.as_view()),
    path("feedback/update/<int:pk>/", FeedbackUpdateView.as_view()),
    path("feedback/delete/<int:pk>/", FeedbackDeleteView.as_view()),

]
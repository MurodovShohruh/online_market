from django.urls import path
from .views import BlackListListCreateView, BlackListDetailView

urlpatterns = [
    path('blacklist/', BlackListListCreateView.as_view()),
    path('blacklist/<int:pk>/', BlackListDetailView.as_view()),
]
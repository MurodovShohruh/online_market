from rest_framework import generics
from .models import BlackList
from .serializers import BlackListSerializer

class BlackListListCreateView(generics.ListCreateAPIView):
    queryset = BlackList.objects.all()
    serializer_class = BlackListSerializer

class BlackListDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = BlackList.objects.all()
    serializer_class = BlackListSerializer
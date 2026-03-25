from rest_framework import generics, filters, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from ..models import Category, Product, Cart, CartItem, ProductVariant
from ..serializers.serializers import (
    CategorySerializer,
    ProductListSerializer,
    ProductDetailSerializer,
    CartSerializer,
    ReviewSerializer,
)
from django.http import Http404

class LangQuerysetMixin:
    def get_lang(self):
        return self.request.GET.get('lang', 'uz')

    def filter_by_lang(self, queryset):
        lang = self.get_lang()

        qs = queryset.filter(language=lang)

        if not qs.exists() and lang != 'uz':
            qs = queryset.filter(language='uz')

        return qs

class CategoryListView(LangQuerysetMixin, generics.ListAPIView):
    serializer_class   = CategorySerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return self.filter_by_lang(
            Category.objects.filter(is_active=True)
        )

class ProductListView(LangQuerysetMixin, generics.ListAPIView):
    serializer_class   = ProductListSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return self.filter_by_lang(
            Product.objects.select_related('category').prefetch_related(
                'images', 'variants', 'reviews'
            )
        )

class ProductDetailView(LangQuerysetMixin, generics.RetrieveAPIView):
    serializer_class   = ProductDetailSerializer
    permission_classes = [AllowAny]
    lookup_field       = 'slug'

    def get_object(self):
        lang = self.get_lang()
        slug = self.kwargs['slug']
        obj = Product.objects.filter(slug=slug, language=lang).first()
        if not obj and lang != 'uz':
            obj = Product.objects.filter(slug=slug, language='uz').first()
        if not obj:
            raise Http404("Product topilmadi")
        return obj
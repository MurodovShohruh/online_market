from rest_framework import viewsets
from rest_framework.permissions import IsAdminUser
from ..models import Category, Product, Cart, CartItem, ProductVariant, Review
from drf_spectacular.utils import extend_schema
from ..serializers.admin_serializers import (
    CategoryAdminSerializer,
    CartItemAdminSerializer,
    CartAdminSerializer,
    ProductAdminSerializer,
    ProductVariantAdminSerializer,
    ReviewAdminSerializer
)

@extend_schema(tags=['Admin — Category'])
class AdminCategoryView(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategoryAdminSerializer
    permission_classes = [IsAdminUser]

@extend_schema(tags=['Admin — CartItem'])
class AdminCartItemView(viewsets.ModelViewSet):
    queryset = CartItem.objects.all()
    serializer_class = CartItemAdminSerializer
    permission_classes = [IsAdminUser]

@extend_schema(tags=['Admin — Cart'])
class AdminCartView(viewsets.ModelViewSet):
    queryset = Cart.objects.all()
    serializer_class = CartAdminSerializer
    permission_classes = [IsAdminUser]

@extend_schema(tags=['Admin — Product'])
class AdminProductView(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductAdminSerializer
    permission_classes = [IsAdminUser]

@extend_schema(tags=['Admin — ProductVariant'])
class AdminProductVariantView(viewsets.ModelViewSet):
    queryset = ProductVariant.objects.all()
    serializer_class = ProductVariantAdminSerializer
    permission_classes = [IsAdminUser]

@extend_schema(tags=['Admin — Review'])
class AdminReviewView(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewAdminSerializer
    permission_classes = [IsAdminUser]
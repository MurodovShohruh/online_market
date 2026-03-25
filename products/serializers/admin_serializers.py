from rest_framework import serializers
from ..models import (
    Category, 
    CartItem, 
    Cart, 
    Product, 
    ProductVariant, 
    Review
    )

class CategoryAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"

class CartItemAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = CartItem
        fields = "__all__"

class CartAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cart
        fields = "__all__"

class ProductAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = "__all__"

class ProductVariantAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = "__all__"

class ReviewAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = "__all__"
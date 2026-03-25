from rest_framework import serializers
from ..models import Category, Product, ProductImage, ProductVariant, Review, Cart, CartItem


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model  = Category
        fields = '__all__'


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model  = ProductImage
        fields = '__all__'


class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model  = ProductVariant
        fields = '__all__'


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Review
        fields = '__all__'


class ProductListSerializer(serializers.ModelSerializer):
    main_image = serializers.SerializerMethodField()

    class Meta:
        model  = Product
        fields = '__all__'

    def get_main_image(self, obj):
        img = obj.images.filter(is_main=True).first()
        return img.image.url if img else None


class ProductDetailSerializer(serializers.ModelSerializer):
    images   = ProductImageSerializer(many=True)
    variants = ProductVariantSerializer(many=True)
    reviews  = ReviewSerializer(many=True)

    class Meta:
        model  = Product
        fields = '__all__'


class CartItemSerializer(serializers.ModelSerializer):
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model  = CartItem
        fields = '__all__'


class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True)

    class Meta:
        model  = Cart
        fields = '__all__'
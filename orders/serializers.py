from rest_framework import serializers
from .models import Order, OrderItem
from products.serializers.serializers import ProductVariantSerializer

class OrderItemSerializer(serializers.ModelSerializer):
    variant  = ProductVariantSerializer(read_only=True)
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model  = OrderItem
        fields = ['id', 'product_name', 'variant', 'price', 'quantity', 'subtotal']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model  = Order
        fields = [
            'id', 'status', 'full_name', 'phone',
            'address', 'city', 'note',
            'total', 'items', 'created_at',
        ]
        read_only_fields = ['id', 'status', 'total', 'created_at']

class OrderCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Order
        fields = ['full_name', 'phone', 'address', 'city', 'note']
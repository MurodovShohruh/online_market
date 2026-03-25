from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from products.models import Cart, CartItem
from .models import Order, OrderItem
from .serializers import OrderSerializer, OrderCreateSerializer


class OrderCreateView(APIView):
    """Savatchadan order yaratish"""
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = OrderCreateSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)

        # Savatchani topish
        if request.user.is_authenticated:
            cart = Cart.objects.filter(user=request.user).first()
        else:
            cart_id = request.session.get('cart_id')
            cart    = Cart.objects.filter(id=cart_id).first() if cart_id else None

        if not cart or not cart.items.exists():
            return Response({'error': 'Savatcha bo\'sh'}, status=400)

        # Order yaratish
        order = serializer.save(
            user=request.user if request.user.is_authenticated else None
        )

        total = 0
        for item in cart.items.select_related('variant__product').all():
            if item.variant.stock < item.quantity:
                order.delete()
                return Response(
                    {'error': f'"{item.variant.product.name}" mahsuloti yetarli emas'},
                    status=400
                )

            OrderItem.objects.create(
                order        = order,
                product      = item.variant.product,
                variant      = item.variant,
                product_name = item.variant.product.name,
                price        = item.variant.price,
                quantity     = item.quantity,
            )
            total += item.variant.price * item.quantity

            # Stokdan kamaytirish
            item.variant.stock -= item.quantity
            item.variant.save(update_fields=['stock'])

        order.total = total
        order.save(update_fields=['total'])

        # Savatchani tozalash
        cart.items.all().delete()

        return Response(OrderSerializer(order).data, status=201)


class OrderListView(generics.ListAPIView):
    """Foydalanuvchi buyurtmalari"""
    serializer_class   = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related(
            'items__variant__product', 'items__variant'
        )


class OrderDetailView(generics.RetrieveAPIView):
    serializer_class   = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related(
            'items__variant__product'
        )
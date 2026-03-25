from django.db import models
from django.conf import settings
from products.models import Product, ProductVariant


class Order(models.Model):
    class Status(models.TextChoices):
        NEW        = "new",        "Yangi"
        PROCESSING = "processing", "Jarayonda"
        SHIPPED    = "shipped",    "Yuborildi"
        COMPLETED  = "completed",  "Yakunlandi"
        CANCELED   = "canceled",   "Bekor qilindi"

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='orders'
    )
    status     = models.CharField(max_length=20, choices=Status.choices, default=Status.NEW)
    full_name  = models.CharField(max_length=200)
    phone      = models.CharField(max_length=20)
    address    = models.TextField()
    city       = models.CharField(max_length=100, blank=True)
    note       = models.TextField(blank=True)
    total      = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering            = ['-created_at']
        verbose_name        = "Buyurtma"
        verbose_name_plural = "Buyurtmalar"

    def __str__(self):
        return f"Order #{self.id} — {self.full_name}"

    def update_total(self):
        self.total = sum(item.subtotal for item in self.items.all())
        self.save(update_fields=['total'])


class OrderItem(models.Model):
    order = models.ForeignKey(
        Order, on_delete=models.CASCADE, related_name='items'
    )
    product = models.ForeignKey(
        Product, on_delete=models.SET_NULL,
        null=True, related_name='order_items'
    )
    variant = models.ForeignKey(
        ProductVariant, on_delete=models.SET_NULL,
        null=True, blank=True, related_name='order_items'
    )
    product_name = models.CharField(max_length=255)
    price        = models.DecimalField(max_digits=12, decimal_places=2)
    quantity     = models.PositiveIntegerField(default=1)

    class Meta:
        verbose_name        = "Buyurtma mahsuloti"
        verbose_name_plural = "Buyurtma mahsulotlari"

    def __str__(self):
        return f"{self.product_name} x {self.quantity}"

    @property
    def subtotal(self):
        return self.price * self.quantity
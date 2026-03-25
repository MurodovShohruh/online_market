import uuid
from django.db import models
from django.contrib.auth import get_user_model
from django.utils.text import slugify
from django.core.validators import MinValueValidator

User = get_user_model()


LANG_CHOICES = (
    ('uz', 'Uzbek'),
    ('ru', 'Russian'),
    ('en', 'English'),
)


class Category(models.Model):
    name        = models.CharField(max_length=100)
    language    = models.CharField(max_length=5, choices=LANG_CHOICES, default='uz')
    slug        = models.SlugField(max_length=120, blank=True)
    parent      = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True, related_name="children")
    image       = models.ImageField(upload_to="categories/", blank=True, null=True)
    description = models.TextField(blank=True)
    is_active   = models.BooleanField(default=True)
    order       = models.PositiveIntegerField(default=0)

    class Meta:
        unique_together = ('slug', 'language')
        ordering = ["order", "name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class Product(models.Model):
    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    category    = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name="products")
    name        = models.CharField(max_length=200)
    language    = models.CharField(max_length=5, choices=LANG_CHOICES, default='uz')
    slug        = models.SlugField(max_length=220, blank=True)
    brand       = models.CharField(max_length=100, blank=True)
    description = models.TextField(blank=True)
    base_price  = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0)])
    is_featured = models.BooleanField(default=False)
    tags        = models.CharField(max_length=255, blank=True)
    created_at  = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('slug', 'language')
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class ProductVariant(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="variants")
    sku     = models.CharField(max_length=100, unique=True)
    price   = models.DecimalField(max_digits=12, decimal_places=2)
    stock   = models.PositiveIntegerField(default=0)


class ProductImage(models.Model):
    product  = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="images")
    image    = models.ImageField(upload_to="products/")
    is_main  = models.BooleanField(default=False)


class Review(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="reviews")
    user    = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    rating  = models.PositiveSmallIntegerField()
    comment = models.TextField(blank=True)


class Cart(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)


class CartItem(models.Model):
    cart     = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name="items")
    variant  = models.ForeignKey(ProductVariant, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)

    @property
    def subtotal(self):
        return self.variant.price * self.quantity
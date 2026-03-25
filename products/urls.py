from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views.views import (
    CategoryListView,
    ProductListView,
    ProductDetailView
)

from .views.admin_view import (
    AdminCategoryView,
    AdminCartItemView,
    AdminCartView,
    AdminProductView,
    AdminProductVariantView,
    AdminReviewView
)

router = DefaultRouter()
router.register(r'admin-control/category', AdminCategoryView, basename="admin-category")
router.register(r'admin-control/cartitem', AdminCartItemView, basename="admin-cartitem")
router.register(r'admin-control/cart', AdminCartView, basename="admin-cart")
router.register(r'admin-control/product', AdminProductView, basename="admin-product")
router.register(r'admin-control/productvariant', AdminProductVariantView, basename="admin-productvariant")
router.register(r'admin-control/review', AdminReviewView, basename="admin-review")

urlpatterns = [
    path("", include(router.urls)),
    path('categories/', CategoryListView.as_view(), name='categories'),
    path('products/', ProductListView.as_view(), name='products'),
    path('products/<slug:slug>/', ProductDetailView.as_view(), name='product-detail'),
]
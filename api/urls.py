from django.urls import path, include
from api.spectacular.urls import urlpatterns as doc_urls
from blacklist.urls import urlpatterns as blacklist_urls
from products.urls import urlpatterns as product_urls
from feedback.urls import urlpatterns as feedback_urls
from orders.urls import urlpatterns as orders

app_name = 'api'
urlpatterns = []

urlpatterns += doc_urls
urlpatterns += blacklist_urls
urlpatterns += product_urls
urlpatterns += feedback_urls
urlpatterns += orders
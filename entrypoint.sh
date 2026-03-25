#!/bin/sh
set -e

echo "Running migrations..."
python manage.py migrate --noinput

echo "Collecting static files..."
python manage.py collectstatic --noinput

echo "Checking superuser..."
python manage.py shell <<PYEOF
from django.contrib.auth import get_user_model
import os

User = get_user_model()
phone     = os.getenv("DJANGO_SUPERUSER_PHONE",     "+998901234567")
password  = os.getenv("DJANGO_SUPERUSER_PASSWORD",  "admin123")
firstname = os.getenv("DJANGO_SUPERUSER_FIRSTNAME", "Admin")
lastname  = os.getenv("DJANGO_SUPERUSER_LASTNAME",  "User")

if not User.objects.filter(phone=phone).exists():
    User.objects.create_superuser(
        phone=phone,
        password=password,
        first_name=firstname,
        last_name=lastname,
    )
    print("Superuser created:", phone)
else:
    print("Superuser already exists:", phone)
PYEOF

echo "Starting server..."
exec "$@"
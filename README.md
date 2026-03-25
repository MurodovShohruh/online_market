# Online Kiyim Do'koni — Backend API

Internet orqali kiyim mahsulotlarini ko'rish, savatchaga qo'shish va buyurtma berish imkonini beruvchi to'liq backend API.

---

## Mundarija

- [Loyiha haqida](#loyiha-haqida)
- [Texnologiyalar](#texnologiyalar)
- [Loyiha tuzilmasi](#loyiha-tuzilmasi)
- [O'rnatish](#ornatish)
- [Muhit o'zgaruvchilari](#muhit-ozgaruvchilari)
- [Ishga tushirish](#ishga-tushirish)
- [API hujjatlari](#api-hujjatlari)
- [Foydalanuvchi rollari va ruxsatlar](#foydalanuvchi-rollari-va-ruxsatlar)
- [Ma'lumotlar modeli](#malumotlar-modeli)
- [API endpointlar](#api-endpointlar)
- [So'rov va javob namunalari](#sorov-va-javob-namunalari)
- [Testlar](#testlar)
- [Xatolarni hal qilish](#xatolarni-hal-qilish)
- [Hissa qo'shish](#hissa-qoshish)

---

## Loyiha haqida

Ushbu loyiha Django va Django REST Framework asosida qurilgan online kiyim do'konining backend qismidir. Tizim uch turdagi foydalanuvchiga xizmat qiladi: admin, sotuvchi va mijoz. Mijozlar mahsulotlarni ko'rishi, qidirishi, savatchaga qo'shishi va buyurtma berishi mumkin. Sotuvchilar mahsulot qo'shadi va tahrirlaydi. Admin esa tizimning barcha qismini boshqaradi.

---

## Texnologiyalar

| Texnologiya | Versiya | Maqsad |
|---|---|---|
| Python | 3.11+ | Dasturlash tili |
| Django | 4.2 | Asosiy web framework |
| Django REST Framework | 3.15 | RESTful API |
| PostgreSQL | 15 | Ma'lumotlar bazasi |
| drf-spectacular | 0.27 | Swagger va OpenAPI hujjatlari |
| Simple JWT | 5.3 | JWT autentifikatsiya |
| Pillow | 10+ | Rasm ishlash |
| python-dotenv | 1.0 | Muhit o'zgaruvchilari |
| gunicorn | 21+ | Production WSGI server |

---

## Loyiha tuzilmasi

```
online_shop/
├── config/
│   ├── settings/
│   │   ├── base.py
│   │   ├── dev.py
│   │   └── prod.py
│   ├── urls.py
│   └── wsgi.py
│
│── accounts/        # Foydalanuvchilar va autentifikatsiya
│── products/        # Mahsulotlar, kategoriyalar, rasmlar
│── orders/          # Buyurtmalar va savatcha
│── core/            # Umumiy yordamchi funksiyalar
├── media/               # Yuklangan fayllar (lokal dev uchun)
├── static/              # Statik fayllar
├── .env.example
├── .gitignore
├── manage.py
└── requirements.txt
```

---

## O'rnatish

### Talablar

- Python 3.11 yoki yuqori
- PostgreSQL 15 yoki yuqori
- Git

### Qadamlar

**1. Repozitoriyani klonlash**

```bash
git clone https://github.com/username/online-shop.git
cd online-shop
```

**2. Virtual muhit yaratish va faollashtirish**

```bash
python -m venv venv

# Linux / macOS
source venv/bin/activate

# Windows
venv\Scripts\activate
```

**3. Kerakli kutubxonalarni o'rnatish**

```bash
pip install -r requirements.txt
```

**4. PostgreSQL ma'lumotlar bazasini yaratish**

```sql
CREATE DATABASE online_shop_db;
CREATE USER shop_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE online_shop_db TO shop_user;
```

**5. Muhit o'zgaruvchilarini sozlash**

```bash
cp .env.example .env
# .env faylini oching va qiymatlarni to'ldiring
```

**6. Migratsiyalarni bajarish**

```bash
python manage.py makemigrations
python manage.py migrate
```

**7. Superuser yaratish**

```bash
python manage.py createsuperuser
```

**8. Statik fayllarni to'plash (production uchun)**

```bash
python manage.py collectstatic
```

---

## Muhit o'zgaruvchilari

`.env.example` faylini nusxa olib `.env` nomini bering va qiymatlarni to'ldiring.

```env
# Django sozlamalari
SECRET_KEY=your-very-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Ma'lumotlar bazasi
DB_NAME=online_shop_db
DB_USER=shop_user
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432

> Diqqat: `.env` faylini hech qachon Git repozitoriyasiga qo'shmang. `.gitignore` faylida `.env` yozilganligini tekshiring.

---

## Ishga tushirish

**Development serverni ishga tushirish**

```bash
python manage.py runserver
```

Server `http://127.0.0.1:8000` manzilida ishlaydi.

**Production (gunicorn bilan)**

```bash
gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3
```

---

## API hujjatlari

Server ishga tushgandan so'ng quyidagi manzillarda API hujjatlarini ko'rishingiz mumkin.

| Interfeys | Manzil |
|---|---|
| Swagger UI | `http://127.0.0.1:8000/api/schema/swagger-ui/` |
| Redoc | `http://127.0.0.1:8000/api/schema/redoc/` |
| OpenAPI sxema | `http://127.0.0.1:8000/api/schema/` |
| Django Admin | `http://127.0.0.1:8000/admin/` |

---

## Foydalanuvchi rollari va ruxsatlar

Tizimda uchta rol mavjud.

**Admin**
Barcha modellarni ko'rish, yaratish, tahrirlash va o'chirish huquqiga ega. Foydalanuvchilarni boshqaradi, buyurtmalar statusini o'zgartiradi, statistikani ko'radi.

**Sotuvchi**
Mahsulot va kategoriya qo'shish hamda o'zi qo'shgan mahsulotlarni tahrirlash huquqiga ega. Boshqa sotuvchining mahsulotini o'zgartira olmaydi.

**Mijoz**
Mahsulotlarni ko'rish, savatchaga qo'shish, buyurtma berish va faqat o'zining buyurtmalari hamda profilini ko'rish huquqiga ega.

| Amal | Admin | Sotuvchi | Mijoz | Mehmon |
|---|---|---|---|---|
| Mahsulotlarni ko'rish | + | + | + | + |
| Mahsulot qo'shish | + | + | - | - |
| Mahsulot tahrirlash | + | Faqat o'ziniki | - | - |
| Mahsulot o'chirish | + | + | - | - |
| Savatchaga qo'shish | + | + | + | + |
| Buyurtma berish | + | + | + | - |
| Buyurtmalarni ko'rish | Barchasi | - | Faqat o'ziniki | - |
| Buyurtma statusini o'zgartirish | + | - | - | - |
| Foydalanuvchilarni boshqarish | + | - | - | - |

> Mehmon foydalanuvchilar savatcha va mahsulotlarni ko'rish uchun session orqali savatchadan foydalana oladi, lekin buyurtma berish uchun ro'yxatdan o'tishi kerak.

---

## Ma'lumotlar modeli

### Accounts

`AbstractUser` dan kengaytirilgan foydalanuvchi modeli. Login uchun `email` ishlatiladi.

| Maydon | Turi | Tavsif |
|---|---|---|
| id | UUIDField | Birlamchi kalit (UUID v4) |
| email | EmailField | Elektron pochta, unique, login uchun |
| phone | CharField | Telefon raqami (+998901234567) |
| role | CharField | admin / seller / customer |
| avatar | ImageField | Profil rasmi |
| birth_date | DateField | Tug'ilgan sana |
| created_at | DateTimeField | Ro'yxatdan o'tgan vaqt |
| updated_at | DateTimeField | Oxirgi yangilanish vaqti |

### Category

Mahsulot kategoriyalari. `parent` maydoni orqali o'z-o'ziga bog'liq tuzilma qo'llab-quvvatlanadi, ya'ni sub-kategoriya yaratish mumkin.

| Maydon | Turi | Tavsif |
|---|---|---|
| id | AutoField | Birlamchi kalit |
| name | CharField | Kategoriya nomi, unique |
| slug | SlugField | URL uchun (auto-generatsiya) |
| parent | ForeignKey | Yuqori kategoriya, ixtiyoriy |
| image | ImageField | Kategoriya rasmi |
| description | TextField | Tavsif |
| is_active | BooleanField | Saytda ko'rinadimi |
| order | PositiveIntegerField | Tartib raqami |

### Product

Asosiy mahsulot modeli. O'lcham va rang ma'lumotlari `ProductVariant` modelida alohida saqlanadi.

| Maydon | Turi | Tavsif |
|---|---|---|
| id | UUIDField | Birlamchi kalit |
| category | ForeignKey | Kategoriya |
| seller | ForeignKey | Sotuvchi (User) |
| name | CharField | Mahsulot nomi |
| slug | SlugField | URL uchun (auto-generatsiya) |
| description | TextField | Tavsif |
| brand | CharField | Brend |
| gender | CharField | men / women / unisex / kids |
| price | DecimalField | Asosiy narx (so'm) |
| discount_price | DecimalField | Chegirma narxi, ixtiyoriy |
| material | CharField | Tarkibi (Paxta 80%, Polyester 20%) |
| status | CharField | active / inactive / draft |
| is_featured | BooleanField | Bosh sahifada ko'rsatish |
| views_count | PositiveIntegerField | Ko'rilganlar soni |
| created_at | DateTimeField | Yaratilgan vaqt |
| updated_at | DateTimeField | Oxirgi yangilanish |

### ProductImage

Mahsulot rasmlari galleryasi. Bir mahsulotda bir nechta rasm bo'lishi mumkin. `is_main=True` bo'lgan rasm asosiy rasm sifatida ko'rsatiladi.

| Maydon | Turi | Tavsif |
|---|---|---|
| id | AutoField | Birlamchi kalit |
| product | ForeignKey | Mahsulot |
| image | ImageField | Rasm fayli |
| alt_text | CharField | SEO uchun rasm tavsifi |
| is_main | BooleanField | Asosiy rasmmi |
| order | PositiveIntegerField | Ko'rsatish tartibi |
| uploaded_at | DateTimeField | Yuklangan vaqt |

### Order

Foydalanuvchi buyurtmasi. Yetkazib berish manzili va narxlar buyurtma paytidagi qiymatlar bilan qayd etiladi — keyinchalik o'zgarmaydi.

| Maydon | Turi | Tavsif |
|---|---|---|
| id | UUIDField | Birlamchi kalit |
| order_number | CharField | Noyob raqam: ORD-202401-0001 (auto) |
| user | ForeignKey | Foydalanuvchi |
| delivery_address | TextField | Yetkazib berish manzili (snapshot) |
| delivery_phone | CharField | Qabul qiluvchi telefon (snapshot) |
| delivery_name | CharField | Qabul qiluvchi ismi (snapshot) |
| subtotal | DecimalField | Mahsulotlar narxi |
| delivery_fee | DecimalField | Yetkazib berish narxi |
| discount_amount | DecimalField | Chegirma miqdori |
| total_price | DecimalField | Jami: subtotal + delivery_fee - discount |
| payment_method | CharField | cash / payme / click / uzcard |
| payment_status | CharField | unpaid / paid / refunded |
| status | CharField | pending / confirmed / processing / shipped / delivered / cancelled |
| note | TextField | Mijoz izohi, ixtiyoriy |
| created_at | DateTimeField | Buyurtma vaqti |
| delivered_at | DateTimeField | Yetkazilgan vaqt, ixtiyoriy |

Buyurtma status ketma-ketligi:

```
pending --> confirmed --> processing --> shipped --> delivered
                |
                v
            cancelled
```

### OrderItem

Buyurtmadagi har bir mahsulot qatori. Narx va mahsulot ma'lumotlari snapshot qilinadi, shuning uchun keyinchalik narx o'zgarse ham eski buyurtma narxi o'zgarmaydi.

| Maydon | Turi | Tavsif |
|---|---|---|
| id | AutoField | Birlamchi kalit |
| order | ForeignKey | Buyurtma |
| product | ForeignKey | Mahsulot (SET_NULL — o'chirilsa null) |
| product_name | CharField | Mahsulot nomi (snapshot) |
| product_image | URLField | Rasm URL (snapshot) |
| unit_price | DecimalField | Birlik narxi buyurtma paytida (snapshot) |
| quantity | PositiveIntegerField | Miqdor |

---

## API endpointlar

Barcha endpointlar `/api/v1/` prefiksi bilan boshlanadi.

### Autentifikatsiya — `/api/v1/auth/`

| Metod | URL | Auth | Tavsif |
|---|---|---|---|
| POST | `/auth/register/` | Yo'q | Ro'yxatdan o'tish |
| POST | `/auth/login/` | Yo'q | Kirish, JWT token olish |
| POST | `/auth/token/refresh/` | Yo'q | Access tokenni yangilash |
| POST | `/auth/logout/` | Kerak | Chiqish, token blacklistga |
| GET | `/auth/profile/` | Kerak | O'z profilini ko'rish |
| PUT | `/auth/profile/` | Kerak | Profilni tahrirlash |
| POST | `/auth/change-password/` | Kerak | Parol o'zgartirish |

### Kategoriyalar — `/api/v1/categories/`

| Metod | URL | Auth | Tavsif |
|---|---|---|---|
| GET | `/categories/` | Yo'q | Barcha kategoriyalar |
| GET | `/categories/{slug}/` | Yo'q | Kategoriya tafsiloti |
| POST | `/categories/` | Admin | Kategoriya yaratish |
| PUT | `/categories/{slug}/` | Admin | Kategoriyani tahrirlash |
| DELETE | `/categories/{slug}/` | Admin | Kategoriyani o'chirish |

### Mahsulotlar — `/api/v1/products/`

| Metod | URL | Auth | Tavsif |
|---|---|---|---|
| GET | `/products/` | Yo'q | Mahsulotlar ro'yxati |
| GET | `/products/{slug}/` | Yo'q | Mahsulot tafsiloti |
| POST | `/products/` | Admin, Sotuvchi | Mahsulot qo'shish |
| PUT | `/products/{slug}/` | Admin, Sotuvchi | Mahsulotni tahrirlash |
| DELETE | `/products/{slug}/` | Admin | Mahsulotni o'chirish |
| POST | `/products/{slug}/images/` | Admin, Sotuvchi | Rasm qo'shish |
| DELETE | `/products/{slug}/images/{id}/` | Admin, Sotuvchi | Rasmni o'chirish |

Filter parametrlari:

| Parametr | Misol | Tavsif |
|---|---|---|
| `search` | `?search=kurtka` | Nom va tavsif bo'yicha qidiruv |
| `category` | `?category=erkaklar` | Kategoriya slug bo'yicha |
| `gender` | `?gender=men` | Jins bo'yicha |
| `min_price` | `?min_price=50000` | Minimal narx |
| `max_price` | `?max_price=200000` | Maksimal narx |
| `is_featured` | `?is_featured=true` | Faqat tavsiya etilganlar |
| `ordering` | `?ordering=-price` | Saralash (- belgisi teskari tartib) |

### Savatcha — `/api/v1/cart/`

| Metod | URL | Auth | Tavsif |
|---|---|---|---|
| GET | `/cart/` | Ixtiyoriy | Savatchani ko'rish |
| POST | `/cart/add/` | Ixtiyoriy | Mahsulot qo'shish |
| PUT | `/cart/items/{id}/` | Ixtiyoriy | Miqdorni o'zgartirish |
| DELETE | `/cart/items/{id}/` | Ixtiyoriy | Mahsulotni o'chirish |
| DELETE | `/cart/clear/` | Ixtiyoriy | Savatchani to'liq tozalash |

> Login qilmagan foydalanuvchilar savatchasidan session_key orqali foydalaniladi. Foydalanuvchi login bo'lganda session savatchasi avtomatik ravishda foydalanuvchi savatchasiga qo'shiladi.

### Buyurtmalar — `/api/v1/orders/`

| Metod | URL | Auth | Tavsif |
|---|---|---|---|
| GET | `/orders/` | Kerak | O'zining buyurtmalari |
| POST | `/orders/` | Kerak | Buyurtma berish |
| GET | `/orders/{id}/` | Kerak | Buyurtma tafsiloti |
| POST | `/orders/{id}/cancel/` | Kerak | Buyurtmani bekor qilish |
| GET | `/admin/orders/` | Admin | Barcha buyurtmalar |
| PUT | `/admin/orders/{id}/status/` | Admin | Status o'zgartirish |

---

## So'rov va javob namunalari

### Ro'yxatdan o'tish

```http
POST /api/v1/auth/register/
Content-Type: application/json

{
    "email": "user@example.com",
    "password": "StrongPass123!",
    "first_name": "Ali",
    "last_name": "Valiyev",
    "phone": "+998901234567"
}
```

Muvaffaqiyatli javob `201 Created`:

```json
{
    "id": "a3f8c2d1-4b5e-4c2a-8f1d-9e7b3c4a5d6e",
    "email": "user@example.com",
    "first_name": "Ali",
    "last_name": "Valiyev",
    "phone": "+998901234567",
    "role": "customer"
}
```

### Savatchaga mahsulot qo'shish

```http
POST /api/v1/cart/add/
Authorization: Bearer eyJ0eXAiOiJKV1QiL...
Content-Type: application/json

{
    "product_id": "b7e4a1c3-2d3e-4f5a-9b8c-1d2e3f4a5b6c",
    "quantity": 2
}
```

Muvaffaqiyatli javob `200 OK`:

```json
{
    "items_count": 2,
    "total_price": "240000.00",
    "items": [
        {
            "id": 1,
            "product_name": "Ko'k erkaklar kurtka",
            "quantity": 2,
            "unit_price": "120000.00",
            "subtotal": "240000.00",
            "product_image": "/media/products/2024/01/kurtka.jpg"
        }
    ]
}
```

### Buyurtma berish

```http
POST /api/v1/orders/
Authorization: Bearer eyJ0eXAiOiJKV1QiL...
Content-Type: application/json

{
    "delivery_name": "Ali Valiyev",
    "delivery_phone": "+998901234567",
    "delivery_address": "Toshkent sh., Chilonzor tumani, Bunyodkor ko'chasi 12-uy",
    "payment_method": "payme",
    "note": "Eshik qo'ng'irog'ini bosing"
}
```

Muvaffaqiyatli javob `201 Created`:

```json
{
    "id": "c9d8e7f6-5a4b-3c2d-1e0f-9g8h7i6j5k4l",
    "order_number": "ORD-202401-0042",
    "status": "pending",
    "payment_status": "unpaid",
    "subtotal": "240000.00",
    "delivery_fee": "15000.00",
    "total_price": "255000.00",
    "items": [
        {
            "product_name": "Ko'k erkaklar kurtka",
            "quantity": 2,
            "unit_price": "120000.00",
            "subtotal": "240000.00"
        }
    ],
    "created_at": "2024-01-15T10:30:00Z"
}
```

---

## Testlar

```bash
# Barcha testlarni ishga tushirish
python manage.py test

# Muayyan app testlari
python manage.py test apps.products
python manage.py test apps.orders

# pytest bilan coverage hisoboti bilan
pytest --cov=apps --cov-report=html

# Coverage hisobotini brauzerda ko'rish
open htmlcov/index.html        # macOS
xdg-open htmlcov/index.html    # Linux
```

---

## Xatolarni hal qilish

**Ma'lumotlar bazasiga ulanish xatosi**

PostgreSQL xizmatining ishlayotganligini va `.env` dagi ma'lumotlar to'g'riligini tekshiring.

```bash
psql -U shop_user -d online_shop_db -h localhost
```

**`ModuleNotFoundError` xatosi**

Virtual muhit faollashtirilganligini va barcha kutubxonalar o'rnatilganligini tekshiring.

```bash
source venv/bin/activate
pip install -r requirements.txt
```

**Rasm yuklanmayapti**

`media/` papkasi mavjudligini va yozish huquqi borligini tekshiring.

```bash
mkdir -p media
chmod 755 media
```

**Migration xatosi**

```bash
find . -path "*/migrations/*.py" -not -name "__init__.py" -delete
python manage.py makemigrations
python manage.py migrate
```

---

## Hissa qo'shish

1. Repozitoriyani fork qiling
2. Yangi branch oching: `git checkout -b feature/yangi-funksiya`
3. O'zgarishlarni commit qiling: `git commit -m "feat: yangi funksiya qo'shildi"`
4. Branch ga push qiling: `git push origin feature/yangi-funksiya`
5. Pull Request oching

Commit xabarlari uchun tavsiya etilgan prefikslar: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`

---

## Litsenziya

MIT License. Batafsil ma'lumot uchun `LICENSE` faylini ko'ring.

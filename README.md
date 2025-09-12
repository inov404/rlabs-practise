# RLabs Practice Project

## 🚀 Швидкий старт

### Передумови

- **Node.js** 22+ 
- **PostgreSQL** 16+ або **Docker** для локальної БД


### 1. Клонування репозиторію

```bash
git clone <repository-url>
cd rlabs-practise
```

### 2. Встановлення залежностей

```bash
npm install
```

### 3. Налаштування бази даних

#### Варіант A: Локальна PostgreSQL

```bash
# Створіть базу даних
createdb develop

# Або через psql
psql -U postgres -c "CREATE DATABASE develop;"
```

#### Варіант B: Docker (рекомендовано)


# Новий Docker Compose
docker compose -f 'src/app/(payload)/docker-compose.yml' up -d
```

#### Варіант C: Хмарна база даних

Використовуйте Supabase, Neon, Railway або інші PostgreSQL хостинги:
- Створіть базу даних
- Отримайте connection string
- Додайте в `.env` файл

### 4. Налаштування змінних середовища

Створіть файл `.env` в корені проекту:

```env
# Database
DATABASE_URI=postgresql://postgres:password@localhost:5434/develop

# Payload CMS
PAYLOAD_SECRET=your-super-secret-key-here

# Client URLs
NEXT_PUBLIC_CLIENT_WEB_URL=http://localhost:3000
NEXT_PUBLIC_CLIENT_API_URL=http://localhost:3000/api/rest
NEXT_PUBLIC_STORE_API_URL=http://localhost:3000/api/rest

# Environment
NODE_ENV=development
```

First, run the development server:

```bash
# Розробка (без Docker)
npm run dev

# Розробка з Docker (новий Docker Compose)
npm run dev:docker


# Або запустіть Docker окремо і тоді
npm run dev
```


## 📋 Доступні команди

```bash
# Розробка
npm run dev              # Запуск в режимі розробки
npm run dev:docker       # Запуск з Docker БД (новий Docker Compose)


# Продакшн
npm run build            # Збірка проекту
npm run start            # Запуск продакшн версії

# Утиліти
npm run lint             # Перевірка коду
npm run type-check       # Перевірка типів TypeScript
npm run clean            # Очищення кешу та build файлів



**Розроблено з ❤️ використовуючи Next.js, Payload CMS та TypeScript**
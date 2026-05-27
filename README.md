# 🚀 UserFlow

**Клієнт-серверний вебзастосунок для керування записами користувачів**

Повнофункціональний CRUD-застосунок з модульною архітектурою, побудований на сучасному стеку технологій. Підтримує створення, перегляд, редагування та видалення записів користувачів, а також пошук, сортування та пагінацію.

---

## 📋 Зміст

- [Технології](#-технології)
- [Архітектура](#-архітектура)
  - [Загальна діаграма](#загальна-діаграма)
  - [Серверна частина](#серверна-частина)
  - [Клієнтська частина](#клієнтська-частина)
- [Структура проєкту](#-структура-проєкту)
- [Модель даних](#-модель-даних)
- [REST API](#-rest-api)
- [Запуск проєкту](#-запуск-проєкту)
- [Скрипти](#-скрипти)

---

## 🛠 Технології

### Backend
| Технологія | Призначення |
|---|---|
| **Node.js** | Серверне середовище виконання |
| **Express 5** | HTTP-фреймворк (middleware, маршрутизація) |
| **TypeScript** | Статична типізація |
| **Prisma ORM** | Типобезпечний доступ до бази даних |
| **PostgreSQL** | Реляційна база даних |
| **Zod** | Валідація вхідних даних та DTO |
| **tsx** | Запуск TypeScript без компіляції (розробка) |

### Frontend
| Технологія | Призначення |
|---|---|
| **React 19** | Бібліотека побудови UI |
| **Vite** | Сучасний інструмент збірки |
| **TypeScript** | Статична типізація |
| **React Router 7** | Клієнтська маршрутизація |
| **Vanilla CSS** | Стилізація (dark mode, glassmorphism, анімації) |

---

## 🏗 Архітектура

### Загальна діаграма

```
┌─────────────────────────────────┐
│         Користувач              │
│     (Веб-браузер)               │
└───────────────┬─────────────────┘
                │ HTTP
┌───────────────▼─────────────────┐
│   Клієнтський вебзастосунок     │
│   [React + TypeScript + Vite]   │
│                                 │
│  ┌──────────┐  ┌──────────────┐ │
│  │ Сторінки │──│ UI-компоненти│ │
│  └────┬─────┘  └──────────────┘ │
│       │                         │
│  ┌────▼──────────────┐          │
│  │  API-модуль       │          │
│  │  (usersApi)       │          │
│  └────┬──────────────┘          │
│       │                         │
│  ┌────▼──────────────┐          │
│  │  HTTP-клієнт      │          │
│  │  (httpClient)     │          │
│  └────┬──────────────┘          │
│       │  ┌───────────────────┐  │
│       │  │ Типи / DTO       │  │
│       │  │ Утиліти           │  │
│       │  │ Адаптер помилок   │  │
│       │  └───────────────────┘  │
└───────┼─────────────────────────┘
        │  HTTP(S) / JSON
        │  /api/*
┌───────▼─────────────────────────┐
│   Серверний застосунок          │
│   [Node.js + Express]           │
│                                 │
│  ┌──────────────────────────┐   │
│  │  REST-маршрути (Router)  │   │
│  └────────────┬─────────────┘   │
│               │                 │
│  ┌────────────▼─────────────┐   │
│  │  Контролери (Controller) │   │
│  └────┬───────────────┬─────┘   │
│       │               │         │
│  ┌────▼─────┐  ┌──────▼──────┐  │
│  │ Валідація│  │ Обробник    │  │
│  │  (Zod)   │  │ помилок     │  │
│  └──────────┘  └─────────────┘  │
│       │                         │
│  ┌────▼──────────────────────┐  │
│  │  Сервісний шар (Service)  │  │
│  └────────────┬──────────────┘  │
│               │                 │
│  ┌────────────▼──────────────┐  │
│  │  Prisma Client (ORM)     │  │
│  └────────────┬──────────────┘  │
└───────────────┼─────────────────┘
                │  SQL
┌───────────────▼─────────────────┐
│        PostgreSQL               │
│   (Реляційна база даних)        │
└─────────────────────────────────┘
```

### Серверна частина

Архітектура сервера побудована на принципі **розділення відповідальностей** (Separation of Concerns) з чіткими шарами:

| Шар | Відповідальність |
|-----|------------------|
| **Routes** | Визначення HTTP-методів та URI, перенаправлення до контролерів |
| **Controllers** | Прийом запиту, витягування даних з `req`, виклик сервісу, формування JSON-відповіді |
| **Validators** | Zod-схеми для валідації `req.body` та `req.query` |
| **Services** | Бізнес-логіка, побудова фільтрів, звернення до Prisma |
| **Middleware** | Централізована обробка помилок, валідація запитів |
| **Prisma Client** | Типобезпечний доступ до PostgreSQL через ORM |

**Потік обробки запиту:**
```
HTTP Request → Router → Validator Middleware → Controller → Service → Prisma → PostgreSQL
                                                                          ↓
HTTP Response ← Controller ← Service ← Prisma ←──────────────────────── DB Result
```

### Клієнтська частина

Клієнт побудований на основі **ES-модулів** з чітким поділом на рівні:

| Рівень | Модулі | Відповідальність |
|--------|--------|------------------|
| **Сторінки** | `UsersListPage`, `UserFormPage` | Контейнери, що координують стан, запити та сценарії |
| **UI-компоненти** | `UserTable`, `UserForm`, `SearchBar`, `Pagination`, `Modal`, ... | Відображення, взаємодія з користувачем |
| **API-модуль** | `usersApi` | Інкапсуляція HTTP-викликів до сервера |
| **HTTP-клієнт** | `httpClient` | Базовий `fetch` wrapper з обробкою помилок |
| **Типи / DTO** | `user.ts` | TypeScript інтерфейси для User, CreateUserDTO, PaginatedResponse |
| **Утиліти** | `errorAdapter`, `formatters` | Нормалізація помилок, форматування даних |

---

## 📁 Структура проєкту

```
UserFlow/
│
├── client/                              # Клієнтська частина
│   ├── public/                          # Статичні файли
│   ├── src/
│   │   ├── api/                         # Модулі доступу до даних
│   │   │   ├── httpClient.ts            #   Базовий HTTP-клієнт (fetch wrapper)
│   │   │   └── usersApi.ts              #   API-модуль для сутності User
│   │   │
│   │   ├── components/                  # UI-компоненти
│   │   │   ├── ConfirmDialog.tsx         #   Діалог підтвердження видалення
│   │   │   ├── Layout.tsx               #   Sidebar layout з навігацією
│   │   │   ├── Modal.tsx                #   Модальне вікно (reusable)
│   │   │   ├── Pagination.tsx           #   Пагінація з номерами сторінок
│   │   │   ├── SearchBar.tsx            #   Пошук з debounce (300ms)
│   │   │   ├── SortableHeader.tsx       #   Заголовок таблиці з сортуванням
│   │   │   ├── UserForm.tsx             #   Форма створення/редагування
│   │   │   └── UserTable.tsx            #   Таблиця користувачів
│   │   │
│   │   ├── pages/                       # Сторінки (контейнери)
│   │   │   ├── UsersListPage.tsx        #   Список користувачів
│   │   │   └── UserFormPage.tsx         #   Створення / редагування
│   │   │
│   │   ├── types/                       # TypeScript типи та DTO
│   │   │   └── user.ts                  #   User, CreateUserDTO, PaginatedResponse, ApiError
│   │   │
│   │   ├── utils/                       # Утиліти
│   │   │   ├── errorAdapter.ts          #   Нормалізація помилок API
│   │   │   └── formatters.ts            #   Форматування дат, телефонів, ролей
│   │   │
│   │   ├── App.tsx                      # Головний компонент з маршрутизацією
│   │   ├── App.css                      # Стилі (dark mode, glassmorphism)
│   │   └── main.tsx                     # Точка входу
│   │
│   ├── index.html                       # HTML-шаблон
│   ├── vite.config.ts                   # Конфігурація Vite + proxy
│   ├── tsconfig.json                    # TypeScript конфігурація
│   └── package.json                     # Залежності клієнта
│
├── server/                              # Серверна частина
│   ├── prisma/
│   │   ├── schema.prisma               # Схема бази даних (модель User)
│   │   └── seed.ts                     # Початкове наповнення (25 тестових записів)
│   │
│   ├── src/
│   │   ├── controllers/                # Контролери
│   │   │   └── userController.ts       #   Обробка HTTP-запитів для User
│   │   │
│   │   ├── services/                   # Сервісний шар
│   │   │   └── userService.ts          #   Бізнес-логіка + виклики Prisma
│   │   │
│   │   ├── routes/                     # REST-маршрути
│   │   │   ├── index.ts                #   Агрегатор всіх маршрутів
│   │   │   └── userRoutes.ts           #   Маршрути /api/users
│   │   │
│   │   ├── validators/                 # Валідація (Zod)
│   │   │   └── userValidator.ts        #   Схеми createUser, updateUser, queryParams
│   │   │
│   │   ├── middleware/                 # Express middleware
│   │   │   ├── errorHandler.ts         #   Централізована обробка помилок
│   │   │   └── validateRequest.ts      #   Middleware валідації запитів
│   │   │
│   │   ├── utils/                      # Утиліти
│   │   │   └── prisma.ts               #   Prisma Client singleton
│   │   │
│   │   └── app.ts                      # Точка входу Express
│   │
│   ├── .env                            # Змінні середовища (DATABASE_URL, PORT)
│   ├── tsconfig.json                   # TypeScript конфігурація
│   └── package.json                    # Залежності сервера
│
└── README.md                           # Документація проєкту
```

---

## 💾 Модель даних

### Сутність `User`

| Поле | Тип | Обмеження | Опис |
|------|-----|-----------|------|
| `id` | `Int` | PK, autoincrement | Унікальний ідентифікатор |
| `firstName` | `String` | required, min 2 | Ім'я |
| `lastName` | `String` | required, min 2 | Прізвище |
| `email` | `String` | required, unique | Електронна пошта |
| `phone` | `String?` | optional | Телефон |
| `role` | `String` | default: `"user"` | Роль: `admin`, `user`, `manager` |
| `department` | `String?` | optional | Відділ |
| `isActive` | `Boolean` | default: `true` | Статус активності |
| `createdAt` | `DateTime` | auto | Дата створення |
| `updatedAt` | `DateTime` | auto | Дата оновлення |

### Prisma Schema

```prisma
model User {
  id         Int      @id @default(autoincrement())
  firstName  String
  lastName   String
  email      String   @unique
  phone      String?
  role       String   @default("user")
  department String?
  isActive   Boolean  @default(true)
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
}
```

---

## 🌐 REST API

Базовий URL: `http://localhost:3001/api`

### Endpoints

| Метод | Endpoint | Опис | Статус |
|-------|----------|------|--------|
| `GET` | `/api/users` | Отримати список користувачів | `200 OK` |
| `GET` | `/api/users/:id` | Отримати одного користувача | `200 OK` |
| `POST` | `/api/users` | Створити нового користувача | `201 Created` |
| `PATCH` | `/api/users/:id` | Оновити користувача (частково) | `200 OK` |
| `DELETE` | `/api/users/:id` | Видалити користувача | `204 No Content` |
| `GET` | `/api/health` | Перевірка стану сервера | `200 OK` |

### Параметри запиту (GET /api/users)

| Параметр | Тип | За замовчуванням | Опис |
|----------|-----|------------------|------|
| `page` | number | `1` | Номер сторінки |
| `limit` | number | `10` | Кількість записів на сторінку |
| `search` | string | — | Пошук по firstName, lastName, email |
| `sortBy` | string | `createdAt` | Поле для сортування |
| `sortOrder` | `asc` \| `desc` | `desc` | Порядок сортування |

### Приклади запитів

```bash
# Отримати список (перша сторінка, 10 записів)
GET /api/users?page=1&limit=10

# Пошук за ім'ям
GET /api/users?search=John

# Сортування за email (зростання)
GET /api/users?sortBy=email&sortOrder=asc

# Комбінований запит
GET /api/users?page=2&limit=5&search=admin&sortBy=lastName&sortOrder=asc
```

### Приклад відповіді (GET /api/users)

```json
{
  "data": [
    {
      "id": 1,
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@example.com",
      "phone": "+380501234567",
      "role": "admin",
      "department": "Engineering",
      "isActive": true,
      "createdAt": "2026-05-27T09:00:00.000Z",
      "updatedAt": "2026-05-27T09:00:00.000Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

### Приклад тіла запиту (POST /api/users)

```json
{
  "firstName": "Олена",
  "lastName": "Шевченко",
  "email": "olena.shevchenko@example.com",
  "phone": "+380671234567",
  "role": "manager",
  "department": "Marketing",
  "isActive": true
}
```

### Формат помилки

```json
{
  "error": "User with this email already exists",
  "details": {
    "code": "P2002",
    "field": "email"
  }
}
```

---

## 🚀 Запуск проєкту

### Передумови

- **Node.js** >= 18.x
- **npm** >= 9.x
- **PostgreSQL** >= 14.x (запущений і доступний)

### 1. Клонування репозиторію

```bash
git clone https://github.com/NeToR-YT/UserFlow.git
cd UserFlow
```

### 2. Налаштування бази даних

Створіть базу даних PostgreSQL:

```bash
psql -U postgres -c "CREATE DATABASE userflow;"
```

Перевірте файл `server/.env` та за потреби оновіть `DATABASE_URL`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/userflow"
PORT=3001
```

### 3. Встановлення залежностей

```bash
# Серверні залежності
cd server
npm install

# Клієнтські залежності
cd ../client
npm install
```

### 4. Міграція та наповнення бази даних

```bash
cd server

# Створення таблиць у БД
npx prisma migrate dev --name init

# Генерація Prisma Client
npx prisma generate

# Наповнення тестовими даними (25 записів)
npm run seed
```

### 5. Запуск сервера

```bash
cd server
npm run dev
```

Сервер запуститься на `http://localhost:3001`

### 6. Запуск клієнта

В окремому терміналі:

```bash
cd client
npm run dev
```

Клієнт запуститься на `http://localhost:5173`

### 7. Відкрийте браузер

Перейдіть на **http://localhost:5173** — застосунок готовий до роботи!

---

## 📜 Скрипти

### Сервер (`server/`)

| Команда | Опис |
|---------|------|
| `npm run dev` | Запуск у режимі розробки (tsx watch) |
| `npm run build` | Компіляція TypeScript у JavaScript |
| `npm run seed` | Наповнення БД тестовими даними |
| `npm run prisma:migrate` | Виконання міграцій Prisma |
| `npm run prisma:generate` | Генерація Prisma Client |

### Клієнт (`client/`)

| Команда | Опис |
|---------|------|
| `npm run dev` | Запуск Vite dev-сервера |
| `npm run build` | Production збірка |
| `npm run preview` | Попередній перегляд production збірки |
| `npm run lint` | ESLint перевірка коду |

---

## 🎨 Особливості інтерфейсу

- **Dark Mode** — глибокий темний дизайн з тонами `#050508` → `#1a1a2e`
- **Glassmorphism** — напівпрозорі елементи з `backdrop-filter: blur()`
- **Градієнти** — акцентні кольори від cyan `#00d4ff` до purple `#7c3aed`
- **Micro-анімації** — fadeIn, slideUp, scaleIn для плавності взаємодії
- **Адаптивний дизайн** — коректне відображення на мобільних пристроях
- **Кастомний scrollbar** — тонкий стилізований scrollbar

---

## 📄 Ліцензія

MIT


# 🏠 НедвижимостьПро

Платформа для поиска, покупки и продажи недвижимости.

## Возможности

**Для всех:**
- Поиск недвижимости с фильтрацией по городу, цене, площади и комнатам
- Просмотр объявлений с фото
- Форма обратной связи

**Для пользователей:**
- Регистрация и личный кабинет
- Добавление объявлений с фото и видео
- Избранное

**Для администратора:**
- Модерация объявлений
- Управление пользователями
- Просмотр сообщений поддержки

## Технологии

- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express, PostgreSQL, JWT, Multer

## Установка

### 1. Клонируйте репозиторий
```bash
git clone https://github.com/BAIL_HIK/nedvizhimost-pro.git
cd nedvizhimost-pro
```

### 2. Настройте базу данных
```bash
# Создайте базу данных в PostgreSQL
# Выполните файл database.sql
```

### 3. Запустите backend
```bash
cd backend
npm install
node server.js
```

### 4. Запустите frontend (в новом терминале)
```bash
cd frontend
npm install
npm start
```

## Вход в систему

| Роль | Email | Пароль |
|------|-------|--------|
| Администратор | admin@nedvizhimost.pro | admin123 |
| Пользователь | Зарегистрируйтесь сами | — |

## Структура проекта

```
nedvizhimost-pro/
├── backend/           # Сервер (Node.js + Express)
│   ├── routes/        # API маршруты
│   ├── middleware/    # Auth проверка
│   ├── uploads/       # Загруженные файлы
│   ├── db.js          # Подключение к БД
│   └── server.js      # Точка входа
│
├── frontend/          # Клиент (React)
│   └── src/
│       ├── pages/     # Главная, Каталог, Профиль, Админка
│       ├── components/# Шапка, Карточка, Footer
│       └── context/   # Авторизация
│
└── database.sql       # Схема БД
```

## API

| Метод | Маршрут | Описание |
|-------|---------|----------|
| POST | /api/auth/register | Регистрация |
| POST | /api/auth/login | Вход |
| GET | /api/properties | Список объявлений |
| GET | /api/properties/:id | Объявление |
| POST | /api/properties | Создать |
| GET | /api/properties/favorites/list | Избранное |
| POST | /api/support/message | Сообщение в поддержку |

**Админка:**
| Метод | Маршрут |
|-------|---------|
| GET | /api/admin/stats |
| GET | /api/admin/users |
| GET | /api/admin/properties |
| PUT | /api/admin/properties/:id/approve |

## Контакты

- Email: info@nedvizhimost.pro

---

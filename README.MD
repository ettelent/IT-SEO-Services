# Успешный проект - IT & SEO Services

Современный SPA сайт для продажи IT и SEO услуг с блогом и системой управления проектами.

## 🚀 Технологический стек

### Frontend
- **Vue.js 3** - прогрессивный JavaScript фреймворк
- **Vue Router** - официальный роутер для Vue.js
- **Pinia** - хранилище состояния
- **Vite** - быстрая сборка и dev-сервер
- **Axios** - HTTP клиент

### Backend
- **Node.js** - серверная платформа
- **Express.js** - веб-фреймворк
- **MySQL 8.0** - реляционная база данных
- **MySQL2** - MySQL клиент для Node.js

### DevOps
- **Docker** - контейнеризация
- **Docker Compose** - оркестрация контейнеров
- **phpMyAdmin** - веб-интерфейс для управления БД

## 📁 Структура проекта

```
uspewniyproject/
├── frontend/                 # Vue.js приложение
│   ├── public/              # Статические файлы
│   ├── src/
│   │   ├── assets/          # Стили, изображения
│   │   ├── components/      # Компоненты Vue
│   │   ├── router/          # Настройка роутинга
│   │   ├── views/           # Страницы
│   │   ├── App.vue          # Главный компонент
│   │   └── main.js          # Точка входа
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.js
│
├── backend/                 # Express.js API
│   ├── db/
│   │   └── init.sql         # Инициализация БД
│   ├── src/
│   │   ├── config/          # Конфигурация
│   │   ├── controllers/     # Контроллеры
│   │   ├── middleware/      # Middleware
│   │   ├── models/          # Модели данных
│   │   ├── routes/          # API роуты
│   │   └── server.js        # Точка входа
│   ├── Dockerfile
│   ├── package.json
│   └── .env
│
├── docker-compose.yml       # Конфигурация Docker Compose
├── .env.example            # Пример переменных окружения
├── .gitignore
└── README.MD
```

## 🎨 Дизайн

Сайт выполнен в **серо-светлых тонах** с современным минималистичным дизайном:
- Цветовая палитра: оттенки серого (#6B7280, #E5E7EB, #F9FAFB)
- Акцентный цвет: зеленый (#10B981)
- Адаптивный дизайн для всех устройств
- Плавные анимации и transitions

## 📄 Страницы

1. **Главная** - Hero секция, услуги, преимущества, технологии, контактная форма
2. **Проекты** - Портфолио выполненных работ
3. **Блог** - Статьи о IT и SEO
4. **FAQ** - Часто задаваемые вопросы
5. **404** - Страница не найдена

## 🛠️ Установка и запуск

### Предварительные требования

- Docker Desktop
- Docker Compose
- Git

### Быстрый старт с Docker

1. **Клонировать репозиторий**
   ```bash
   git clone <repository-url>
   cd uspewniyproject
   ```

2. **Создать .env файлы из примера**
   ```bash
   cp .env.example backend/.env
   ```

3. **Запустить все сервисы с Docker Compose**
   ```bash
   docker-compose up -d
   ```

4. **Открыть в браузере**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000
   - phpMyAdmin: http://localhost:8080

### Остановка сервисов

```bash
docker-compose down
```

### Удаление данных

```bash
docker-compose down -v
```

## 🔧 Локальная разработка (без Docker)

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend будет доступен по адресу: http://localhost:5173

### Backend

```bash
cd backend
npm install
npm run dev
```

Backend API будет доступен по адресу: http://localhost:3000

### База данных

Установите MySQL 8.0 локально и выполните скрипт инициализации:

```bash
mysql -u root -p < backend/db/init.sql
```

## 🔌 API Endpoints

### Проекты
- `GET /api/projects` - Получить все проекты
- `GET /api/projects/:id` - Получить проект по ID
- `POST /api/projects` - Создать новый проект

### Блог
- `GET /api/blog` - Получить все статьи
- `GET /api/blog/:slug` - Получить статью по slug
- `POST /api/blog` - Создать новую статью

### Контакты
- `POST /api/contact` - Отправить контактную форму

### Служебные
- `GET /api/health` - Проверка состояния API

## 🗄️ База данных

### Таблицы

- **projects** - Портфолио проектов
- **blog_posts** - Статьи блога
- **contact_messages** - Сообщения из контактной формы
- **faq_items** - Вопросы и ответы

### Доступ к phpMyAdmin

- URL: http://localhost:8080
- Сервер: `mysql`
- Пользователь: `root`
- Пароль: `root_password`

## 🌐 Переменные окружения

### Backend (.env)

```env
NODE_ENV=development
PORT=3000

DB_HOST=mysql
DB_USER=uspewniy_user
DB_PASSWORD=uspewniy_password
DB_NAME=uspewniy_db
DB_PORT=3306
```

### Frontend

Переменные окружения для frontend задаются в docker-compose.yml:

```env
VITE_API_URL=http://localhost:3000/api
```

## 📦 Зависимости

### Frontend

- vue@^3.4.21
- vue-router@^4.3.0
- pinia@^2.1.7
- axios@^1.6.7
- vite@^5.1.6

### Backend

- express@^4.18.3
- mysql2@^3.9.2
- cors@^2.8.5
- dotenv@^16.4.5
- helmet@^7.1.0
- morgan@^1.10.0
- express-validator@^7.0.1

## 🔐 Безопасность

- Helmet.js для установки security headers
- CORS настроен для разрешенных источников
- Валидация входных данных с express-validator
- Защита от SQL инъекций через prepared statements

## 🚧 TODO / Будущие улучшения

- [ ] Добавить аутентификацию администратора
- [ ] Создать админ-панель для управления контентом
- [ ] Интегрировать отправку email уведомлений
- [ ] Добавить пагинацию для блога и проектов
- [ ] Реализовать поиск по блогу
- [ ] Добавить фильтры и сортировку проектов
- [ ] Интегрировать систему комментариев
- [ ] Настроить CI/CD pipeline
- [ ] Добавить unit и e2e тесты
- [ ] Оптимизировать SEO (meta tags, sitemap, robots.txt)

## 📝 Лицензия

ISC

## 👥 Авторы

Успешный проект - IT & SEO Services

## 📞 Контакты

- Email: info@uspewniy.ru
- Телефон: +7 (999) 123-45-67
- Адрес: Москва, Россия

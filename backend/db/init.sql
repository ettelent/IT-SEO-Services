-- Успешный проект - Database Initialization Script

CREATE DATABASE IF NOT EXISTS uspewniy_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE uspewniy_db;

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  content LONGTEXT,
  image_url VARCHAR(500),
  tech_stack JSON,
  client VARCHAR(255),
  project_url VARCHAR(500),
  published BOOLEAN DEFAULT 1,
  views INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_published (published),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Blog Posts Table
CREATE TABLE IF NOT EXISTS blog_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  excerpt TEXT,
  content LONGTEXT NOT NULL,
  image_url VARCHAR(500),
  category VARCHAR(100),
  tags JSON,
  published BOOLEAN DEFAULT 1,
  views INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_slug (slug),
  INDEX idx_published (published),
  INDEX idx_category (category),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  message TEXT NOT NULL,
  status ENUM('new', 'read', 'replied', 'archived') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- FAQ Table
CREATE TABLE IF NOT EXISTS faq_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question VARCHAR(500) NOT NULL,
  answer TEXT NOT NULL,
  category VARCHAR(100),
  sort_order INT DEFAULT 0,
  published BOOLEAN DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_published (published),
  INDEX idx_category (category),
  INDEX idx_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data for projects
INSERT INTO projects (title, description, content, tech_stack, client, published) VALUES
('Интернет-магазин электроники',
 'Разработка полнофункционального интернет-магазина с системой управления товарами',
 'Создали современный интернет-магазин с адаптивным дизайном, интеграцией платежных систем и системой управления складом.',
 '["Vue.js", "Node.js", "MongoDB", "Stripe"]',
 'ТехноМир',
 1),
('Корпоративный сайт',
 'Современный корпоративный сайт с адаптивным дизайном',
 'Разработали корпоративный сайт с современным дизайном, CMS для управления контентом и мультиязычной поддержкой.',
 '["React", "Express", "MySQL", "Docker"]',
 'ООО "Прогресс"',
 1),
('SaaS платформа',
 'Облачное решение для управления проектами',
 'Создали SaaS-платформу для управления проектами с функциями командной работы, таск-трекингом и аналитикой.',
 '["Vue.js", "Node.js", "PostgreSQL", "AWS"]',
 'ProjectHub',
 1);

-- Insert sample data for blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, category, tags, published) VALUES
('SEO тренды 2026 года',
 'seo-trends-2026',
 'Актуальные тренды поисковой оптимизации в новом году',
 'В 2026 году SEO продолжает эволюционировать. Основные тренды включают голосовой поиск, искусственный интеллект, мобильную оптимизацию и Core Web Vitals...',
 'SEO',
 '["SEO", "тренды", "оптимизация"]',
 1),
('Best Practices Vue.js разработки',
 'vuejs-best-practices',
 'Лучшие практики для создания масштабируемых приложений на Vue.js',
 'Vue.js - один из самых популярных фреймворков для создания современных веб-приложений. В этой статье мы рассмотрим лучшие практики разработки...',
 'Разработка',
 '["Vue.js", "JavaScript", "frontend"]',
 1),
('Как улучшить производительность сайта',
 'website-performance',
 'Практические советы по оптимизации скорости загрузки веб-сайта',
 'Производительность сайта напрямую влияет на конверсию и пользовательский опыт. Рассмотрим ключевые методы оптимизации...',
 'Оптимизация',
 '["производительность", "оптимизация", "web"]',
 1);

-- Insert sample data for FAQ
INSERT INTO faq_items (question, answer, category, sort_order, published) VALUES
('Сколько времени занимает разработка сайта?',
 'Срок разработки зависит от сложности проекта. Простой лендинг можно создать за 1-2 недели, корпоративный сайт - за 1-2 месяца, а сложный интернет-магазин или веб-приложение может занять от 2 до 6 месяцев.',
 'Общие вопросы',
 1,
 1),
('Какие технологии вы используете?',
 'Мы работаем с современным стеком технологий: Vue.js, React, Node.js, Express, MongoDB, MySQL, Docker и другими. Выбор конкретных технологий зависит от задач проекта.',
 'Технологии',
 2,
 1),
('Предоставляете ли вы техническую поддержку?',
 'Да, мы предоставляем техническую поддержку и обслуживание после запуска проекта. Предлагаем различные пакеты поддержки в зависимости от ваших потребностей.',
 'Поддержка',
 3,
 1),
('Как формируется стоимость проекта?',
 'Стоимость рассчитывается индивидуально и зависит от сложности проекта, используемых технологий, дизайна и дополнительных функций. Свяжитесь с нами для бесплатной консультации и расчета стоимости.',
 'Общие вопросы',
 4,
 1),
('Занимаетесь ли вы SEO-продвижением?',
 'Да, мы предоставляем услуги комплексного SEO-продвижения, включая техническую оптимизацию, контент-маркетинг и link-building.',
 'SEO',
 5,
 1);

-- Create user for application
CREATE USER IF NOT EXISTS 'uspewniy_user'@'%' IDENTIFIED BY 'uspewniy_password';
GRANT ALL PRIVILEGES ON uspewniy_db.* TO 'uspewniy_user'@'%';
FLUSH PRIVILEGES;

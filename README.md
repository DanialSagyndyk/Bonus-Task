# MoodQuest ✦

**MoodQuest** — интерактивное React-приложение, которое превращает текущее настроение, уровень энергии и свободное время пользователя в небольшой персональный квест.

## Идея проекта

Вместо обычного списка дел MoodQuest предлагает игровой подход к повседневности. Пользователь выбирает одно из шести настроений, указывает уровень энергии и доступное время. Приложение подбирает подходящее приключение из банка сценариев. Каждый квест состоит из короткого описания, награды в XP и чек-листа этапов.

### Основные функции
- 6 состояний настроения, 3 уровня энергии и 5 вариантов свободного времени.
- Генерация квеста с учётом выбранных параметров.
- Интерактивные этапы: пользователь отмечает каждый шаг.
- Завершение квеста и начисление XP.
- Система уровней и прогресс-бар.
- Избранное: сохранение и удаление любимых квестов.
- История с датой и наградой каждого сгенерированного квеста.
- Данные сохраняются в `localStorage` и остаются после перезагрузки.
- Адаптивный интерфейс для мобильных устройств и компьютеров.

## Технологии
- React 18+
- Vite
- JavaScript
- CSS (responsive layout, animations)
- Lucide React icons
- Browser Local Storage

## Запуск локально

Требуется Node.js 18+.

```bash
npm install
npm run dev
```

Открой адрес, который покажет Vite (обычно `http://localhost:5173`).

Для production-сборки:

```bash
npm run build
npm run preview
```

## Публикация на Vercel
1. Создай новый публичный репозиторий GitHub и загрузи в него файлы этого проекта.
2. Открой https://vercel.com/new и импортируй созданный GitHub-репозиторий.
3. Framework Preset: **Vite**. Build Command: `npm run build`. Output Directory: `dist`.
4. Нажми Deploy. После успешной сборки скопируй публичный URL проекта.
5. Добавь ссылку на опубликованное приложение в этот README в разделе ниже.

## Ссылки
- **Live application:** _добавить URL после публикации_
- **GitHub repository:** _добавить URL репозитория_

## Exact AI prompt

> Create a completely original, polished, responsive React application named “MoodQuest”. The concept is a playful personal micro-adventure generator: users select their current mood, energy level, and available time, and the app generates a short, meaningful quest tailored to those inputs. Build a premium dark cosmic visual identity with purple gradients, subtle orbital/planet motifs, clear typography, responsive layouts, and refined micro-interactions. Include six mood choices, three energy levels, five time presets, a quest bank with meaningful varied tasks, a quest detail view with a checklist, XP rewards, a level/progress system, a favorites collection, and a history of generated quests. Users must be able to complete quests only after checking every step. Persist XP, favorites, completion records, and history in localStorage so data survives refresh. Make every visible control functional, provide empty states and feedback toast messages, and ensure the interface works on mobile and desktop. Use React, Vite, JavaScript, CSS, and Lucide React icons. Do not use a generic todo-list or dashboard template; make the product feel like a small interactive game.

## Примечание
Проект не требует API-ключей или внешней базы данных: основные пользовательские данные хранятся локально в браузере. Для сдачи задания нужно опубликовать репозиторий и развернуть приложение по инструкции выше.

# Чат (Slack)

[![hexlet-check](https://github.com/nicky2pc/react-urfu-project-12/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/nicky2pc/react-urfu-project-12/actions)
[![check](https://github.com/nicky2pc/react-urfu-project-12/actions/workflows/check.yml/badge.svg)](https://github.com/nicky2pc/react-urfu-project-12/actions/workflows/check.yml)

Напишите real-time приложение на React, используя AJAX, REST, websockets, React (с хуками) + Zustand + TanStack Query + @mantine/form

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/ose685

Приложение: https://react-urfu-project-12-ohrn.onrender.com


## Возможности

- Регистрация и вход по JWT, защищённая страница чата
- Каналы: переключение, создание, переименование и удаление, сообщения в реальном времени через Socket.IO
- Уведомления об ошибках сети и действиях с каналами, фильтр нецензурных слов
- Интерфейс на русском через i18next, ошибки продакшена уходят в Sentry

## Стек

- JavaScript, React, Vite, Mantine
- Zustand, TanStack Query, React Router, i18next, Socket.IO
- Сервер: [@hexlet/chat-server](https://www.npmjs.com/package/@hexlet/chat-server)

## Установка

```bash
git clone https://github.com/nicky2pc/react-urfu-project-12.git
cd react-urfu-project-12
make install
```

Сбор ошибок: задайте `VITE_SENTRY_DSN` (пример в `.env.example`) в окружении сборки, например в `.env.local` или в переменных сервиса на Render.

## Использование

```bash
make develop  # сервер на :5001 и Vite на :5002 с прокси к нему
make build    # сборка в dist
make start    # сервер раздаёт dist и API на :5001
make lint     # oxlint и oxfmt
```

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.

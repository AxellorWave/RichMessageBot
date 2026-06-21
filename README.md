# RichMessageBot

Telegram-бот для отправки rich-сообщений из `.md` и `.html` файлов.

## Установка на сервер

### Требования

- Docker и Docker Compose ([инструкция по установке](https://docs.docker.com/engine/install/))

### Шаги

**1. Скачать docker-compose.yml**

```bash
curl -O https://raw.githubusercontent.com/AxellorWave/RichMessageBot/master/docker-compose.yml
```

**2. Создать файл с токеном**

```bash
echo "BOT_TOKEN=your_token_here" > .env
```

Токен получается у [@BotFather](https://t.me/BotFather).

**3. Запустить**

```bash
docker compose up -d
```

Образ скачается автоматически.

### Управление

```bash
# Остановить
docker compose down

# Посмотреть логи
docker compose logs -f

# Обновить до новой версии
docker compose pull && docker compose up -d
```

# RichMessageBot

Telegram bot that sends rich messages from `.md` / `.html` files or from a built-in Mini App editor.

## Deploy on a server

### Requirements

- A VPS with Docker and Docker Compose ([install guide](https://docs.docker.com/engine/install/))
- A domain pointing to the server's IP (e.g. a free `*.duckdns.org`)
- Ports `80` and `443` open

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/AxellorWave/RichMessageBot.git
cd RichMessageBot
```

**2. Create the .env file**

```bash
cp .env.example .env
```

Edit `.env`:

```
BOT_TOKEN=<token from @BotFather>
DOMAIN=yourname.duckdns.org
WEBAPP_URL=https://yourname.duckdns.org
```

**3. Start**

```bash
docker compose up -d
```

Caddy automatically issues a Let's Encrypt certificate for `DOMAIN` on first start
(make sure the domain already resolves to this server and ports 80/443 are open).

**4. Register the Mini App in @BotFather**

- `/newapp` → choose the bot → set the Web App URL to `https://yourname.duckdns.org`

### Management

```bash
docker compose logs -f          # logs
docker compose pull             # pull the latest bot image
docker compose up -d            # apply updates
docker compose down             # stop
```

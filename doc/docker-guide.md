# Docker Guide for Family Assistant

## What is Docker?

Docker lets you run applications inside **containers** — isolated environments that include everything the app needs (code, runtime, dependencies) bundled together. Think of a container like a lightweight virtual machine that starts in seconds and behaves the same on every machine.

For this project, Docker runs three services so you don't have to manually install PostgreSQL or worry about port conflicts:

| Service    | What it is              | Port |
|------------|-------------------------|------|
| `backend`  | Spring Boot API         | 8080 |
| `frontend` | Next.js app             | 3000 |
| `db`       | PostgreSQL database     | 5432 |

---

## Prerequisites

Install **Docker Desktop** from https://www.docker.com/products/docker-desktop — it includes both Docker and Docker Compose.

Verify the install:

```bash
docker --version
docker compose version
```

---

## Key Concepts

**Image** — a blueprint for a container (like a class in Java). Built once, used many times.

**Container** — a running instance of an image (like an object). Isolated from your machine.

**Docker Compose** — a tool for defining and running multiple containers together using a `docker-compose.yml` file.

**Volume** — persistent storage that survives container restarts. Used here to keep your database data between runs.

---

## Common Commands

### Start all services

```bash
docker-compose up
```

Add `--build` to rebuild images after code changes:

```bash
docker-compose up --build
```

Run in the background (detached mode):

```bash
docker-compose up -d
```

### Start only the database

Useful during local development when running the backend from IntelliJ:

```bash
docker-compose up db
```

### Stop all services

```bash
docker-compose down
```

To also delete the database volume (wipes all data):

```bash
docker-compose down -v
```

### View running containers

```bash
docker ps
```

### View logs

All services:

```bash
docker-compose logs
```

A specific service:

```bash
docker-compose logs backend
```

Follow logs in real time:

```bash
docker-compose logs -f backend
```

### Restart a single service

```bash
docker-compose restart backend
```

---

## Typical Development Workflow

### Option A — Run everything in Docker

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8080
- Database: localhost:5432

Use this when you want to test the full stack together.

### Option B — Run only the DB in Docker, backend/frontend locally

This is faster during active development since you avoid rebuilding Docker images on every change.

**Step 1** — Start just the database:

```bash
docker-compose up db
```

**Step 2** — Run the backend from IntelliJ or terminal:

```bash
cd backend
./mvnw spring-boot:run
```

**Step 3** — Run the frontend:

```bash
cd frontend
npm run dev
```

The backend's `application.yaml` defaults to `localhost:5432` so it connects to the Docker DB automatically.

---

## The docker-compose.yml Explained

```yaml
services:
  backend:
    build: ./backend        # Build image from backend/Dockerfile
    ports:
      - "8080:8080"         # host:container port mapping
    environment:
      DB_URL: jdbc:postgresql://db:5432/familyassistant
      DB_USERNAME: postgres
      DB_PASSWORD: postgres
    depends_on:
      - db                  # Wait for db to start first

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"

  db:
    image: postgres:latest  # Use official Postgres image (no Dockerfile needed)
    environment:
      POSTGRES_DB: familyassistant
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
```

Note that inside Docker, services talk to each other by **service name** (`db`, `backend`, `frontend`) rather than `localhost`. That's why the backend's `DB_URL` uses `db:5432` instead of `localhost:5432`.

---

## Connecting to the Database

You can inspect the database directly using any PostgreSQL client (e.g. IntelliJ's built-in Database tool, DBeaver, or psql).

**Connection details:**

| Field    | Value            |
|----------|------------------|
| Host     | `localhost`      |
| Port     | `5432`           |
| Database | `familyassistant`|
| Username | `postgres`       |
| Password | `postgres`       |

Using `psql` from the terminal:

```bash
psql -h localhost -U postgres -d familyassistant
```

Or connect directly into the running container:

```bash
docker exec -it family-assistant-db-1 psql -U postgres -d familyassistant
```

---

## Troubleshooting

**Port already in use**
Another process is using 5432 or 8080. Find and stop it, or change the host port in `docker-compose.yml` (the left side of `host:container`).

**Backend can't connect to DB**
Make sure the `db` container is running (`docker ps`) before starting the backend. If using Option B, ensure `docker-compose up db` is running first.

**Changes not reflected after code edit**
Rebuild the image: `docker-compose up --build`

**Want to start fresh**
```bash
docker-compose down -v
docker-compose up --build
```
This wipes all containers, images, and database data.

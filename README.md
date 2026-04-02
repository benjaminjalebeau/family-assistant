# AI Family Assistant

- **Frontend:** React / Next.js
- **Backend:** Spring Boot 4 (Java 21)
- **Database:** PostgreSQL (Dockerized)
- **AI Integration:** Groq (Llama 3.1 8B Instant)
- **Containerization:** Docker + Docker Compose

This project demonstrates:

- REST API development with Spring Boot
- AI integration for chat and data generation
- JPA/PostgreSQL data persistence
- Multi-service architecture with Docker

---

## Project Structure

```
family-assistant/
│
├── backend/                        # Spring Boot backend
│   ├── src/main/java/com/ben/familyassistant/
│   │   ├── controller/             # REST endpoints
│   │   ├── service/                # Business logic & AI integration
│   │   ├── model/                  # JPA entities
│   │   ├── repository/             # Spring Data repositories
│   │   ├── dto/                    # Request/response objects
│   │   └── config/                 # CORS, data seeding
│   ├── src/main/resources/
│   │   └── application.yaml
│   └── pom.xml
│
├── frontend/                       # React / Next.js frontend
│   ├── pages/
│   │   ├── index.js                # Family members list
│   │   └── chat.js                 # AI chat interface
│   ├── components/
│   │   ├── FamilyCard.js           # Member display card
│   │   ├── AddMemberModal.js       # Manual entry form
│   │   └── GenerateModal.js        # AI generation form
│   └── package.json
│
├── doc/                            # Project documentation
│   └── docker-guide.md
├── docker-compose.yml
└── README.md
```

---

## Features

### Family Members Page (`/`)
- View all family members stored in PostgreSQL
- **Add Member** — manually enter a family member with full details
- **Generate with AI** — generate 1–20 fake family members using Groq
- **Delete** any member with one click

### Chat Page (`/chat`)
- Ask the AI anything about the family members in the database
- Full conversation history maintained within the session
- AI is grounded in real DB data — will not invent details not explicitly stored

---

## Backend API Endpoints

### Health Check
- `GET /api/health` — returns `"OK"`

### Family Members

| Method | URL | Description |
|--------|-----|-------------|
| `GET` | `/api/family` | Get all family members |
| `POST` | `/api/family` | Add a single family member |
| `DELETE` | `/api/family/{id}` | Delete a family member |
| `POST` | `/api/family/generate` | AI-generate N fake members and save them |

**FamilyMember model:**
```json
{
  "id": "Long",
  "name": "String",
  "role": "String",
  "age": "Integer",
  "occupation": "String",
  "city": "String",
  "school": "String",
  "interests": "String",
  "notes": "String"
}
```

**Generate request body:**
```json
{ "count": 5 }
```

### Chat

- `POST /api/chat`

**Request body:**
```json
{
  "message": "String",
  "history": [{ "role": "user|assistant", "content": "String" }]
}
```

- **AI Provider:** [Groq](https://console.groq.com)
- **Model:** `llama-3.1-8b-instant`
- System prompt is built dynamically from all family members in the DB

---

## Local Development

### Prerequisites

- Java JDK 21
- Node.js
- Docker & Docker Compose
- Maven
- A free [Groq API key](https://console.groq.com)

### Environment Setup

Create `backend/.env`:

```
GROQ_API_KEY=your_groq_api_key_here
```

### Option A — Full Docker

```bash
docker-compose up --build
```

### Option B — DB in Docker, backend/frontend locally (recommended for development)

```bash
# Terminal 1 — start the database
docker-compose up db

# Terminal 2 — start the backend
cd backend
./mvnw spring-boot:run

# Terminal 3 — start the frontend
cd frontend
npm install
npm run dev
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8080 |
| PostgreSQL | localhost:5432 |

See `doc/docker-guide.md` for a full Docker reference.

---

## Roadmap

### Near-term
- **Edit family members** — update existing records from the UI
- **Environment-aware API URL** — replace hardcoded `localhost:8080` with an env var so the frontend works outside local dev
- **Delete all / clear generated records** — bulk action for resetting generated data

### Mid-term
- **Family member relationships** — link members to each other (e.g. parent/child, spouse) stored in the database
- **Richer member profiles** — add fields like birthday, email, phone for more detailed records
- **Persist chat history** — save conversations per session or user to the database

### Long-term
- **Family tree view** — visual graph of relationships between members, navigable in the UI
- **Authentication** — user accounts so multiple families can use the app independently
- **Streaming chat responses** — stream Groq responses token-by-token for a snappier chat experience
- **CI/CD pipeline** — automated testing and Docker-based deployment

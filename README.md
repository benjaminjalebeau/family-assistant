# AI Family Assistant

- **Frontend:** React / Next.js (Dockerized)
- **Database:** PostgreSQL (Dockerized)
- **AI Integration:** Live AI chat powered by Groq (Llama 3.1)
- **Containerization:** Docker + Docker Compose for local orchestration

This project demonstrates:

- REST API development
- AI endpoint integration
- Multi-service architecture
- Docker-based development environment

---

## Project Structure

```
family-assistant/
│
├── backend/ # Spring Boot backend
│ ├── src/main/java/com/ben/familyassistant/
│ │ ├── controller/ # API endpoints
│ │ ├── service/ # Business logic
│ │ ├── model/ # Data objects
│ │ └── dto/ # Request/response objects
│ └── pom.xml
│
├── frontend/ # React / Next.js frontend
│ ├── pages/
│ ├── components/
│ └── package.json
│
├── docker-compose.yml # Orchestrates backend, frontend, database
└── README.md
```

---

## Backend API Endpoints

### 1. Health Check

- **URL:** `/api/health`
- **Method:** `GET`
- **Description:** Returns `"OK"` to verify the backend is running
- **Response Example:**

```json
"OK"
```

### 2. Family Data

- **URL:** `/api/family`
- **Method:** `GET`
- **Description:** Returns a list of family members
- **Response Example:**

```json
[
  {"id":1,"name":"John","role":"Father","age":45},
  {"id":2,"name":"Jane","role":"Mother","age":42},
  {"id":3,"name":"Sam","role":"Son","age":18}
]
```

- **Model:** `FamilyMember`

```json
{
  "id": "Long",
  "name": "String",
  "role": "String",
  "age": "Integer"
}
```

### 3. Chat Endpoint

- **URL:** `/api/chat`
- **Method:** `POST`
- **Description:** Sends a message to the Groq AI (Llama 3.1 8B) and returns a real AI-generated response
- **Request Body Example:**

```json
{
  "message": "What should we have for dinner tonight?"
}
```

- **Response Example:**

```json
"Here are a few dinner ideas depending on what you're in the mood for: ..."
```

- **DTO:** `ChatRequest`

```json
{
  "message": "String"
}
```

- **AI Provider:** [Groq](https://console.groq.com) — requires a `GROQ_API_KEY` set in `backend/.env`
- **Model:** `llama-3.1-8b-instant`

---

## Local Development

### Prerequisites

- Java JDK 21
- IntelliJ IDEA (or VS Code)
- Node.js (for frontend)
- Docker & Docker Compose
- Maven
- A free [Groq API key](https://console.groq.com)

### Environment Setup

Create `backend/.env` with your Groq API key:

```
GROQ_API_KEY=your_groq_api_key_here
```

### Run Backend

```bash
cd backend
./mvnw spring-boot:run
```

### Run Frontend

```bash
cd frontend
npm install
npm run dev
```

### Run All Services via Docker

```bash
docker-compose up --build
```

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080
- **PostgreSQL:** localhost:5432

---

## Notes for AI Agents

- All backend endpoints are RESTful
- `/api/family` returns structured family data
- `/api/chat` receives `ChatRequest` and returns a `String` response
- YAML configuration used: `application.yml`
- JAR packaging: `backend/target/*.jar`
- Docker Compose defines three services: `frontend`, `backend`, `db`

**Example agent workflow:**

1. Send `GET` to `/api/family` → parse JSON
2. Send `POST` to `/api/chat` → parse AI response
3. Update frontend or database as needed
4. Can extend `/api/chat` to call AI tools

---

## Future Enhancements

- Replace in-memory family data with PostgreSQL
- Implement real-time streaming with WebSockets
- Add authentication for users
- Add Dockerized CI/CD pipeline for testing and deployment
- Persist chat history per user

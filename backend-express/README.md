# AI QR Backend (Express + OpenAI)

## Setup

```bash
cd backend-express
npm install
```

Create a `.env` file:

```
OPENAI_API_KEY=your_openai_api_key_here
```

Then run:

```bash
npm start
```

The API will listen on `http://localhost:3000`:

- `GET /api/item?id=123` → product JSON
- `POST /api/chat` with `{ context, question }` → AI answer

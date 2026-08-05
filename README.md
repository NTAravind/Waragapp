# RAG App

This is a practice AI dev project built on Next.js, React, Supabase, and Meta WhatsApp integration. It is intended as a learning application for building a retrieval-augmented generation (RAG) workflow and connecting an AI assistant to WhatsApp.

## What this project does

- Ingests text into a vector store via Supabase and embeddings.
- Uses a RAG-style query to retrieve contextual data for a user prompt.
- Receives WhatsApp webhook messages from Meta and stores conversation history in memory.
- Sends WhatsApp replies using Gemini via the `ai` and `@ai-sdk/google` packages.
- Demonstrates an AI dev practice flow, not a production-ready application.

## Key files and routes

- `app/api/ingest/route.ts`
  - Accepts `POST` requests with `{ text }`.
  - Stores text chunks in the RAG ingestion pipeline.

- `app/api/whatsapp/webhooks/route.ts`
  - Handles WhatsApp webhook verification and incoming messages.
  - Adds incoming user messages to an in-memory conversation store.
  - Forwards the phone number to `app/api/whatsapp/sendmessage` to generate a reply.

- `app/api/whatsapp/sendmessage/route.ts`
  - Reads conversation history from `lib/store.ts`.
  - Uses `lib/rag/answer.ts` to query Supabase for context.
  - Calls Gemini to generate a reply and sends it to the WhatsApp API.

- `lib/rag/answer.ts`
  - Embeds the incoming question.
  - Uses Supabase RPC `match_documents` to fetch relevant content.

- `lib/store.ts`
  - Keeps a temporary in-memory message history keyed by phone number.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment variables in a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-key
WHATSAPP_API_KEY=your-whatsapp-api-token
WHATSAPP_VERIFY_TOKEN=your-whatsapp-verify-token
```

3. Run the development server:

```bash
npm run dev
```

4. Open the app in your browser at `http://localhost:3000`.

## Notes for AI dev practice

- This app is meant for experimentation and learning.
- Message history is stored in memory and is not persisted across server restarts.
- The WhatsApp webhook verifies requests using a token and then triggers AI response generation.
- The current front-end is a starter Next.js page; most logic lives in API routes and backend helpers.

## Useful commands

- `npm run dev` — start the local development server
- `npm run build` — build the app for production
- `npm run start` — run the built app
- `npm run lint` — check code quality with ESLint

## Important

This is a practice project for AI development. Do not use this as-is for production messaging or sensitive data handling.

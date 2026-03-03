# Resend Playground Design

## Purpose

A playground for testing the Resend email API with two standalone TypeScript scripts:
1. Send a single polished HTML email to a specified recipient
2. Batch send to all subscribed users from a Postgres database

Real-world use cases: investor updates and integrator API changelog notifications.
Test content uses lorem ipsum.

## Tech Stack

- **Runtime:** Bun
- **Language:** TypeScript
- **Email:** Resend Node.js SDK (`resend`)
- **Database:** postgres.js (`postgres`)
- **Env:** `.env` file with `RESEND_API_KEY`, `DATABASE_URL`, `FROM_EMAIL`

## Project Structure

```
resend-playground/
  src/
    send-single.ts      # Script 1: send one HTML email
    send-batch.ts        # Script 2: query Postgres, batch send
    template.ts          # HTML email template function
    db.ts                # Postgres connection helper
  sql/
    create-subscribers.sql
  .env.example
  package.json
  tsconfig.json
```

## Script 1: send-single.ts

- CLI usage: `bun run src/send-single.ts joan@example.com "Joan"`
- Initializes Resend with `RESEND_API_KEY`
- Calls `resend.emails.send()` with polished HTML template
- Logs email ID on success, error details on failure

## Script 2: send-batch.ts

- Connects to Postgres via `DATABASE_URL`
- Queries: `SELECT email, name FROM subscribers WHERE subscribed = true`
- Chunks results into batches of 100 (Resend batch API limit)
- Uses `resend.batch.send()` for each chunk with permissive validation
- Logs progress: subscriber count, batch progress, success/failure per batch
- Closes DB connection when done

## Database Schema

```sql
CREATE TABLE subscribers (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    subscribed BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);
```

## HTML Email Template

- Responsive, polished newsletter-style layout
- Inline CSS (email clients strip `<style>` tags)
- Personalized greeting: "Hey {name}!"
- Sections: header with logo placeholder, body with lorem ipsum, footer with unsubscribe placeholder
- Clean typography, good spacing, works across Gmail/Outlook/Apple Mail

## Error Handling

- Validate env vars exist before running
- Graceful error messages on DB connection failure
- Log Resend API errors with details
- Batch script continues if individual batches fail (permissive mode)

## Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| PG client | postgres.js | Clean tagged template syntax, fast, zero deps, perfect for scripts |
| Runtime | Bun | Native TS support, no build step, fast |
| Architecture | Standalone scripts | Playground - simple, direct, no unnecessary abstraction |
| Batch handling | Chunk into 100s | Future-proof for larger subscriber lists |
| Name field | Single `name` column | Simpler schema, greeting uses whatever is stored |
| Email design | Polished newsletter | Will be adapted for real investor/integrator updates |

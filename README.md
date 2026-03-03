# Resend Playground

A playground for testing the [Resend](https://resend.com) email API with two standalone TypeScript scripts — one for sending a single polished HTML email, and another for batch sending to subscribers from a Postgres database.

## Tech Stack

- **Runtime:** [Bun](https://bun.sh)
- **Email:** [Resend](https://resend.com) Node.js SDK
- **Database:** [postgres.js](https://github.com/porsager/postgres)

## Setup

### 1. Install dependencies

```bash
bun install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in your `.env`:

```
RESEND_API_KEY=re_your_api_key_here
DATABASE_URL=postgresql://user:password@localhost:5432/your_db
FROM_EMAIL=Your Name <you@yourdomain.com>
```

### 3. Create the subscribers table

```bash
psql $DATABASE_URL -f sql/create-subscribers.sql
```

This creates the `subscribers` table and inserts sample test data.

## Usage

### Send a single email

```bash
bun run send:single <email> <name>
```

```bash
bun run send:single joan@example.com "Joan"
```

### Send to all subscribers

Queries the database for all rows where `subscribed = true` and sends emails in batches of 100.

```bash
bun run send:batch
```

## Project Structure

```
src/
  send-single.ts   # Send one email to a specified recipient
  send-batch.ts    # Query Postgres and batch send to all subscribers
  template.ts      # Polished newsletter HTML email template
  config.ts        # Environment variable validation
  db.ts            # Postgres connection and subscriber query
sql/
  create-subscribers.sql   # Table schema and seed data
```

## Database Schema

| Column       | Type         | Description                  |
|--------------|--------------|------------------------------|
| `id`         | SERIAL       | Primary key                  |
| `email`      | VARCHAR(255) | Subscriber email (unique)    |
| `name`       | VARCHAR(255) | Subscriber name              |
| `subscribed` | BOOLEAN      | Whether to include in sends  |
| `created_at` | TIMESTAMP    | Row creation timestamp       |

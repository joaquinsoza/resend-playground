# Resend Playground Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build two standalone TypeScript scripts for testing the Resend email API — one for single sends, one for batch sends from a Postgres subscriber list.

**Architecture:** Two independently runnable Bun scripts sharing a common HTML template module and DB helper. Environment config via `.env`. SQL file provided separately for table creation.

**Tech Stack:** Bun, TypeScript, Resend SDK (`resend`), postgres.js (`postgres`)

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `.env.example`
- Create: `.gitignore`

**Step 1: Initialize the project with Bun**

Run:
```bash
cd /Users/coderipper/Dev/resend-playground
bun init -y
```

**Step 2: Install dependencies**

Run:
```bash
bun add resend postgres
```

**Step 3: Update tsconfig.json**

Overwrite `tsconfig.json` with:

```json
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "rootDir": "src",
    "types": ["bun-types"]
  },
  "include": ["src/**/*"]
}
```

**Step 4: Create .env.example**

Create `.env.example`:
```
RESEND_API_KEY=re_your_api_key_here
DATABASE_URL=postgresql://user:password@localhost:5432/your_db
FROM_EMAIL=Your Name <you@yourdomain.com>
```

**Step 5: Create .gitignore**

Create `.gitignore`:
```
node_modules/
dist/
.env
*.lock
```

**Step 6: Create src directory**

Run:
```bash
mkdir -p src sql
```

**Step 7: Commit**

```bash
git add package.json tsconfig.json .env.example .gitignore bun.lock
git commit -m "chore: scaffold project with bun, resend, and postgres.js"
```

---

### Task 2: SQL Schema File

**Files:**
- Create: `sql/create-subscribers.sql`

**Step 1: Write the SQL file**

Create `sql/create-subscribers.sql`:
```sql
CREATE TABLE IF NOT EXISTS subscribers (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    subscribed BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Sample data for testing
INSERT INTO subscribers (email, name, subscribed) VALUES
    ('test1@example.com', 'Alice', true),
    ('test2@example.com', 'Bob', true),
    ('test3@example.com', 'Charlie', false)
ON CONFLICT (email) DO NOTHING;
```

**Step 2: Commit**

```bash
git add sql/create-subscribers.sql
git commit -m "chore: add subscribers table schema and seed data"
```

---

### Task 3: Environment Config Helper

**Files:**
- Create: `src/config.ts`

**Step 1: Write the config module**

Create `src/config.ts`:
```typescript
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing required environment variable: ${name}`);
    process.exit(1);
  }
  return value;
}

export const config = {
  resendApiKey: requireEnv("RESEND_API_KEY"),
  databaseUrl: requireEnv("DATABASE_URL"),
  fromEmail: requireEnv("FROM_EMAIL"),
};
```

**Step 2: Commit**

```bash
git add src/config.ts
git commit -m "feat: add environment config helper with validation"
```

---

### Task 4: Database Helper

**Files:**
- Create: `src/db.ts`

**Step 1: Write the DB module**

Create `src/db.ts`:
```typescript
import postgres from "postgres";
import { config } from "./config";

export interface Subscriber {
  email: string;
  name: string;
}

export function createDbClient() {
  return postgres(config.databaseUrl);
}

export async function fetchSubscribedUsers(
  sql: postgres.Sql
): Promise<Subscriber[]> {
  const rows = await sql<Subscriber[]>`
    SELECT email, name
    FROM subscribers
    WHERE subscribed = true
  `;
  return rows;
}
```

**Step 2: Commit**

```bash
git add src/db.ts
git commit -m "feat: add postgres connection helper and subscriber query"
```

---

### Task 5: HTML Email Template

**Files:**
- Create: `src/template.ts`

**Step 1: Write the template module**

Create `src/template.ts` with a polished, responsive, inline-styled newsletter HTML template. The function signature:

```typescript
export function buildEmailHtml(name: string): string {
  return `<!DOCTYPE html>
<html lang="en">
...full inline-styled HTML...
</html>`;
}

export const EMAIL_SUBJECT = "Monthly Update — March 2026";
```

The template must include:
- Inline CSS only (no `<style>` block — email clients strip them)
- Max width 600px, centered, light background
- Header section with a bold title and subtle accent color
- Personalized greeting: `Hey ${name}!`
- 2-3 paragraphs of lorem ipsum body content with good typography (line-height 1.6, readable font stack)
- A CTA-style button (just a styled link placeholder)
- Footer with muted text, company placeholder, unsubscribe link placeholder
- Works in Gmail, Outlook, Apple Mail (table-based layout for Outlook compat)

**Step 2: Verify template renders correctly**

Run:
```bash
bun -e "import { buildEmailHtml } from './src/template'; const fs = require('fs'); fs.writeFileSync('/tmp/email-preview.html', buildEmailHtml('Joan')); console.log('Preview saved to /tmp/email-preview.html');"
```

Open `/tmp/email-preview.html` in a browser to visually inspect.

**Step 3: Commit**

```bash
git add src/template.ts
git commit -m "feat: add polished newsletter HTML email template"
```

---

### Task 6: Single Email Send Script

**Files:**
- Create: `src/send-single.ts`

**Step 1: Write the send-single script**

Create `src/send-single.ts`:
```typescript
import { Resend } from "resend";
import { config } from "./config";
import { buildEmailHtml, EMAIL_SUBJECT } from "./template";

const [recipientEmail, recipientName] = process.argv.slice(2);

if (!recipientEmail || !recipientName) {
  console.error("Usage: bun run src/send-single.ts <email> <name>");
  console.error('Example: bun run src/send-single.ts joan@example.com "Joan"');
  process.exit(1);
}

const resend = new Resend(config.resendApiKey);

console.log(`Sending email to ${recipientName} <${recipientEmail}>...`);

const { data, error } = await resend.emails.send({
  from: config.fromEmail,
  to: recipientEmail,
  subject: EMAIL_SUBJECT,
  html: buildEmailHtml(recipientName),
});

if (error) {
  console.error(`Failed to send email: [${error.name}] ${error.message}`);
  process.exit(1);
}

console.log(`Email sent successfully! ID: ${data?.id}`);
```

**Step 2: Test with a dry run (expect API key error since no real key yet)**

Run:
```bash
RESEND_API_KEY=re_test FROM_EMAIL="Test <test@test.com>" DATABASE_URL=x bun run src/send-single.ts test@example.com "Test"
```

Expected: Should fail with a Resend API error (invalid key), confirming the script runs and hits the API.

**Step 3: Commit**

```bash
git add src/send-single.ts
git commit -m "feat: add single email send script"
```

---

### Task 7: Batch Email Send Script

**Files:**
- Create: `src/send-batch.ts`

**Step 1: Write the send-batch script**

Create `src/send-batch.ts`:
```typescript
import { Resend } from "resend";
import { config } from "./config";
import { createDbClient, fetchSubscribedUsers } from "./db";
import { buildEmailHtml, EMAIL_SUBJECT } from "./template";
import type { Subscriber } from "./db";
import type { CreateEmailOptions } from "resend";

const BATCH_SIZE = 100;

function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

function buildEmailPayload(subscriber: Subscriber): CreateEmailOptions {
  return {
    from: config.fromEmail,
    to: subscriber.email,
    subject: EMAIL_SUBJECT,
    html: buildEmailHtml(subscriber.name),
  };
}

const sql = createDbClient();

try {
  console.log("Fetching subscribed users...");
  const subscribers = await fetchSubscribedUsers(sql);

  if (subscribers.length === 0) {
    console.log("No subscribed users found. Nothing to send.");
    process.exit(0);
  }

  console.log(`Found ${subscribers.length} subscribed user(s).`);

  const resend = new Resend(config.resendApiKey);
  const chunks = chunkArray(subscribers, BATCH_SIZE);

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    const payloads = chunk.map(buildEmailPayload);

    console.log(
      `Sending batch ${i + 1}/${chunks.length} (${chunk.length} emails)...`
    );

    const { data, error } = await resend.batch.send(payloads, {
      batchValidation: "permissive",
    });

    if (error) {
      console.error(
        `Batch ${i + 1} failed: [${error.name}] ${error.message}`
      );
      continue;
    }

    const successCount = data?.data?.length ?? 0;
    console.log(`Batch ${i + 1} sent: ${successCount} email(s) queued.`);
  }

  console.log("All batches processed.");
} catch (err) {
  console.error("Fatal error:", err);
  process.exit(1);
} finally {
  await sql.end();
}
```

> **Note:** The `CreateEmailOptions` type import may need adjustment — check the actual export from `resend` package. If it doesn't export that type, inline the type or use the object shape directly.

**Step 2: Test with a dry run (expect DB connection error since no real DB)**

Run:
```bash
RESEND_API_KEY=re_test FROM_EMAIL="Test <test@test.com>" DATABASE_URL=postgresql://localhost:5432/nonexistent bun run src/send-batch.ts
```

Expected: Should fail with a Postgres connection error, confirming the script runs and attempts DB connection.

**Step 3: Commit**

```bash
git add src/send-batch.ts
git commit -m "feat: add batch email send script with chunking"
```

---

### Task 8: Add npm scripts and final README touches

**Files:**
- Modify: `package.json` (add scripts)

**Step 1: Add convenience scripts to package.json**

Add to `package.json` scripts:
```json
{
  "scripts": {
    "send:single": "bun run src/send-single.ts",
    "send:batch": "bun run src/send-batch.ts"
  }
}
```

**Step 2: Commit**

```bash
git add package.json
git commit -m "chore: add convenience npm scripts for send commands"
```

---

### Task 9: End-to-End Verification

**Step 1: Set up your .env**

Copy `.env.example` to `.env` and fill in real values:
```bash
cp .env.example .env
# Edit .env with your real RESEND_API_KEY, DATABASE_URL, FROM_EMAIL
```

**Step 2: Create the subscribers table**

Run the SQL against your database:
```bash
psql $DATABASE_URL -f sql/create-subscribers.sql
```

**Step 3: Test single send**

```bash
bun run send:single your-real-email@example.com "YourName"
```

Expected: Email arrives in inbox. Console logs email ID.

**Step 4: Test batch send**

```bash
bun run send:batch
```

Expected: Fetches subscribers, sends batch, logs progress and email IDs.

**Step 5: Final commit if any tweaks needed**

```bash
git add -A
git commit -m "chore: final tweaks from e2e testing"
```

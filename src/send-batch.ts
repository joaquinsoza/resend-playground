import { Resend } from "resend";
import { config } from "./config";
import { createDbClient, fetchSubscribedUsers } from "./db";
import { buildEmailHtml, EMAIL_SUBJECT } from "./template";
import type { Subscriber } from "./db";

const BATCH_SIZE = 100;

function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

function buildEmailPayload(subscriber: Subscriber) {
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

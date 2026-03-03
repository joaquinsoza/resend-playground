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

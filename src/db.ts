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

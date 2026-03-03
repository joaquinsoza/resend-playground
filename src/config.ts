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

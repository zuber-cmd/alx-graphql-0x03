import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://<your-dsn-from-sentry>", // replace with your DSN from Sentry project settings
  tracesSampleRate: 1.0, // capture 100% of transactions for performance monitoring
});

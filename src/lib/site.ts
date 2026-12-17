const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://thuto-maoeng.vercel.app");

export const siteUrl = new URL(configuredOrigin);

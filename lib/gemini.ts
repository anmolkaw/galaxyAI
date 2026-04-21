import { env } from "@/lib/env";

export const geminiConfig = {
  apiKey: env.GEMINI_API_KEY ?? "",
};

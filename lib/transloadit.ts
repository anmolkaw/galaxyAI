import { env } from "@/lib/env";

export const transloaditConfig = {
  authKey: env.TRANSLOADIT_AUTH_KEY ?? "",
  authSecret: env.TRANSLOADIT_AUTH_SECRET ?? "",
};

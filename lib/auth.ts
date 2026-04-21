import { auth } from "@clerk/nextjs/server";
import type { Route } from "next";
import { redirect } from "next/navigation";

export async function getAuthUserId() {
  const { userId } = await auth();
  return userId;
}

export async function requireAuth() {
  const userId = await getAuthUserId();

  if (!userId) {
    redirect("/sign-in" as Route);
  }

  return userId;
}

export async function requireApiAuth() {
  const userId = await getAuthUserId();

  if (!userId) {
    throw new Error("UNAUTHORIZED");
  }

  return userId;
}

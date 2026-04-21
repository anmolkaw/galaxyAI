import { auth } from "@clerk/nextjs/server";
import { ArrowRightIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export default async function MarketingHomePage() {
  const { userId } = await auth();

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <section className="mx-auto flex w-full max-w-3xl flex-col gap-8 rounded-2xl border border-border/80 bg-card p-10 shadow-2xl shadow-black/20">
        <div className="space-y-3">
          <p className="text-xs font-medium tracking-[0.28em] text-muted-foreground uppercase">
            Galaxy.ai Assignment
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            NextFlow
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Phase 1 bootstrap is complete. Sign in to access the protected
            workflow routes and continue incremental feature development.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {userId ? (
            <Button asChild>
              <Link href="/workflow">
                Open Workflow Builder
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
          ) : (
            <>
            <Button asChild>
              <Link href={"/sign-in" as Route}>
                Sign In
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={"/sign-up" as Route}>Create Account</Link>
            </Button>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

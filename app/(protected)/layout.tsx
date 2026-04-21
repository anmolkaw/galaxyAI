import { Topbar } from "@/components/layout/topbar";
import { LeftSidebar } from "@/components/sidebars/left-sidebar";
import { RightSidebar } from "@/components/sidebars/right-sidebar";

import { requireAuth } from "@/lib/auth";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireAuth();

  return (
    <div className="h-screen min-h-0 min-w-0 overflow-hidden bg-neutral-950 text-neutral-200">
      <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden">
        <Topbar />
        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
          <LeftSidebar />
          <main className="flex min-h-0 min-w-0 flex-1 overflow-hidden bg-neutral-950 p-4">
            <div className="h-full w-full min-h-0 min-w-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-1 shadow-lg shadow-black/20">
              {children}
            </div>
          </main>
          <RightSidebar />
        </div>
      </div>
    </div>
  );
}

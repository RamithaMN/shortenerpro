import { auth } from "@clerk/nextjs/server";
import { Suspense, type ReactNode } from "react";

async function ProtectedDashboard({ children }: { children: ReactNode }) {
  await auth.protect();

  return children;
}

export default function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  return (
    <Suspense fallback={null}>
      <ProtectedDashboard>{children}</ProtectedDashboard>
    </Suspense>
  );
}

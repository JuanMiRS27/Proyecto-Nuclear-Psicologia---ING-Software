"use client";

import { Sidebar } from "@/layouts/sidebar";
import { Navbar } from "@/layouts/navbar";
import { AtmosphereBackground, PageContainer } from "@/components/design-system";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative flex h-screen overflow-hidden bg-background">
      <AtmosphereBackground />
      <Sidebar />
      <div className="relative flex flex-1 flex-col overflow-hidden">
        <Navbar />
        <main className="relative flex-1 overflow-y-auto">
          <div className="page-content-layer min-h-full">
            <PageContainer>{children}</PageContainer>
          </div>
        </main>
      </div>
    </div>
  );
}

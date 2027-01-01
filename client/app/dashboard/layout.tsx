"use client";
import CreateWorkSpace from "@/components/create-workspace";
import { ProtectedRoute } from "@/components/protected-route";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <CreateWorkSpace>{children}</CreateWorkSpace>
    </ProtectedRoute>
  );
}

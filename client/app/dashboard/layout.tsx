"use client";
import { Loading } from "@/components/loading";
import { ProtectedRoute } from "@/components/protected-route";
import { useLoading } from "@/context/loadingContext";
import { WorkSpaceContextProvider } from "@/context/workSpaceContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { loading } = useLoading();

  return (
    <ProtectedRoute>
      <WorkSpaceContextProvider>
        {loading && <Loading />}
        <div className={loading ? "hidden" : "block"}>{children}</div>
      </WorkSpaceContextProvider>
    </ProtectedRoute>
  );
}

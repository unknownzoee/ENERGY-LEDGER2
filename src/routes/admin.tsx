
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppLayout } from "@/components/ledger/AppLayout";
import { ProtectedRoute } from "@/lib/auth/ProtectedRoute";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AppLayout role="admin">
        <Outlet />
      </AppLayout>
    </ProtectedRoute>
  );
}

import { Outlet } from "react-router-dom";
import AdminSidebar from "@/components/feature/AdminSidebar";
import AdminErrorBoundary from "@/components/AdminErrorBoundary";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      <AdminErrorBoundary>
        <main className="lg:ml-64 pt-14 lg:pt-0">
          <Outlet />
        </main>
      </AdminErrorBoundary>
    </div>
  );
}
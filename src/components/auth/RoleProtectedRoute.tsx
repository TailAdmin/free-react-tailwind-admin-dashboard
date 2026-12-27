
import { Navigate, Outlet } from "react-router";
import { useAuth } from "@/contexts";

export default function RoleProtectedRoute() {
  const { profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">
          Sedang menyemak kebenaran akses...
        </p>
      </div>
    );
  }

  if (profile?.role !== "super_admin") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

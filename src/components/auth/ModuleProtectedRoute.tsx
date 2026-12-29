
import { Navigate, Outlet } from "react-router";
import {
  useModulePermissions,
  type PermissionAction,
} from "@/hooks/useModulePermissions";

type Props = {
  moduleKey: string;
  action?: PermissionAction;
};

export default function ModuleProtectedRoute({
  moduleKey,
  action = "can_view",
}: Props) {
  const { hasPermission, loading } = useModulePermissions();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">
          Checking module access...
        </p>
      </div>
    );
  }

  if (!hasPermission(moduleKey, action)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

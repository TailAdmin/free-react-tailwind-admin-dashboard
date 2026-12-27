
import AppLayout from "@/components/layout/app-layout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import RoleProtectedRoute from "@/components/auth/RoleProtectedRoute";
import CalendarPage from "@/pages/main/calendar";
import FormElementsPage from "@/pages/main/forms/form-elements";
import { BlankPage, Error404Page } from "@/pages/main/pages";
import ProfilePage from "@/pages/main/profile";
import BasicTablesPage from "@/pages/main/tables/basic-tables";
import UserManagementPage from "@/pages/main/users";
import { AuthLayout, SignInPage } from "@/pages/others/auth";
import BarChartPage from "@/pages/others/charts/bar-chart";
import LineChartPage from "@/pages/others/charts/line-chart";
import Alerts from "@/pages/others/ui-elements/alerts";
import Avatars from "@/pages/others/ui-elements/avatars";
import Badges from "@/pages/others/ui-elements/badges";
import Buttons from "@/pages/others/ui-elements/buttons";
import Images from "@/pages/others/ui-elements/images";
import Videos from "@/pages/others/ui-elements/videos";
import "flatpickr/dist/flatpickr.css";
import { Route, Routes } from "react-router";
import ModuleProtectedRoute from "@/components/auth/ModuleProtectedRoute";
import RoleManagementPage from "@/pages/main/roles";
import AnaPathDashboard from "@/pages/main/dashboard/anapath-dashboard";
import AddOnTest from "@/pages/bookings/add-on-test";
import DistributionRecord from "@/pages/distribution/distribution-record";

export default function App() {
  return (
    <Routes>
      {/* Dashboard - Login Required */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route element={<ModuleProtectedRoute moduleKey="dashboard" />}>
            <Route index element={<AnaPathDashboard />} />
          </Route>
      
<Route element={<ModuleProtectedRoute moduleKey="specimenManagement" />}>
  <Route
    path="/specimens/received"
    element={<BlankPage />}
  />
  <Route
    path="/specimens/corrective-action"
    element={<BlankPage />}
  />
  <Route
    path="/specimens/disposal"
    element={<BlankPage />}
  />
  <Route
    path="/specimens/statistics"
    element={<BlankPage />}
  />
  <Route
    path="/specimens/others"
    element={<BlankPage />}
  />
  <Route
    path="/specimens/bookings/add-on-test"
    element={<AddOnTest />}
  />
  <Route
  path="/specimens/distribution-record"
  element={<DistributionRecord />}
/>
</Route>

      <Route element={<ModuleProtectedRoute moduleKey="staffManagement" />}>
         <Route path="/staff" element={<BlankPage />} />
        </Route>
      <Route element={<ModuleProtectedRoute moduleKey="laboratoryManagement" />}>
         <Route path="/laboratory" element={<BlankPage />} />
        </Route>
      <Route element={<ModuleProtectedRoute moduleKey="documentsLinks" />}>
         <Route path="/documents" element={<BlankPage />} />
        </Route>
      <Route element={<ModuleProtectedRoute moduleKey="reports" />}>
         <Route path="/reports" element={<BlankPage />} />
        </Route>
          <Route path="/profile" element={<ProfilePage />} />
      <Route element={<RoleProtectedRoute />}>
          <Route path="/users" element={<UserManagementPage />} />
        </Route>
      <Route element={<RoleProtectedRoute />}>
           <Route path="/roles" element={<RoleManagementPage />} />
        </Route>
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/blank" element={<BlankPage />} />

          <Route path="/form-elements" element={<FormElementsPage />} />
          <Route path="/basic-tables" element={<BasicTablesPage />} />

          <Route path="/alerts" element={<Alerts />} />
          <Route path="/avatars" element={<Avatars />} />
          <Route path="/badge" element={<Badges />} />
          <Route path="/buttons" element={<Buttons />} />
          <Route path="/images" element={<Images />} />
          <Route path="/videos" element={<Videos />} />

          <Route path="/line-chart" element={<LineChartPage />} />
          <Route path="/bar-chart" element={<BarChartPage />} />
        </Route>
      </Route>

      {/* Sign In */}
      <Route element={<AuthLayout />}>
        <Route path="/signin" element={<SignInPage />} />
      </Route>

      {/* Error Page */}
      <Route path="/error-404" element={<Error404Page />} />

      {/* Fallback */}
      <Route path="*" element={<Error404Page />} />
    </Routes>
  );
}

import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import AddressSection from "./address";
import DangerZone from "./danger";
import PersonalInformationSection from "./personal-information";
import SecuritySection from "./security";
import { useAuth } from "@/contexts/auth-context";
import { defaultPersonalInfo } from "./personal-information/data";
import type { PersonalInfo } from "./personal-information/types";

export default function ProfilePage() {
    const { profile } = useAuth();
    const fullName =
  profile?.full_name?.trim() || defaultPersonalInfo.fullName;

const nameParts = fullName.split(/\s+/);

const personalInfo: PersonalInfo = {
  ...defaultPersonalInfo,
  avatarUrl: profile?.avatar_url || defaultPersonalInfo.avatarUrl,
  fullName,
  firstName: nameParts[0] || "",
  lastName: nameParts.slice(1).join(" "),
  email: profile?.email || defaultPersonalInfo.email,
  role: profile?.position || profile?.role || defaultPersonalInfo.role,
};
  return (
    <div>
      <PageMeta
        title="AnaPath JPMP"
        description="AnaPath JPMP - Sistem Pengurusan Unit Patologi Anatomi"
      />
      <PageBreadcrumb pageTitle="Profile" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 lg:p-6 dark:border-gray-800 dark:bg-white/3">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 lg:mb-7 dark:text-white/90">
          Profile
        </h3>
        <div className="space-y-6">
          <PersonalInformationSection data={personalInfo} />
          <AddressSection />
          <SecuritySection />
          <DangerZone />
        </div>
      </div>
    </div>
  );
}

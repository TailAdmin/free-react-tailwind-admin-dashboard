import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import BlankPageContent from "./index";

export default function BlankPage() {
  return (
    <div>    
      <PageMeta
        title="AnaPath JPMP"
        description="AnaPath JPMP - Anatomical Pathology Department Management System"
       />

      <PageBreadcrumb pageTitle="Blank Page" />
      <BlankPageContent />
    </div>
  );
}

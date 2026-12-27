import { PageMeta } from "@/components/shared/page-meta";
import SignUp from "./index";

export default function SignUpPage() {
  return (
    <>
      <PageMeta
        title="AnaPath JPMP"
        description="AnaPath JPMP - Anatomical Pathology Department Management System"
      />
      <SignUp />
    </>
  );
}

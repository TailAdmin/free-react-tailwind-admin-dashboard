import { PageMeta } from "@/components/shared/page-meta";
import SignIn from "./index";

export default function SignInPage() {
  return (
    <>
      <PageMeta
          title="AnaPath JPMP"
          description="AnaPath JPMP - Anatomical Pathology Department Management System"
      />
      <SignIn />
    </>
  );
}

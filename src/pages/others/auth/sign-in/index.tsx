
import SignInFormFields from "./form";
import SignInHeader from "./header";

export default function SignIn() {
  return (
    
<div className="flex w-full items-center justify-center px-5 py-8 lg:w-1/2 lg:pl-4 xl:pr-65">
<div className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-cyan-100/30 bg-[#ffffff]/[0.01] p-7 shadow-[0_0_50px_rgba(34,211,238,0.25),inset_0_1px_2px_rgba(255,255,255,0.25)] backdrop-blur-md sm:p-9">

    {/* Top glass reflection */}
    <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-white/25 via-cyan-100/10 to-transparent" />

    {/* Cyan glow */}
    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-300/25 blur-3xl" />

    {/* Blue glow */}
    <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />

    {/* Glass highlight */}
    <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.04] via-transparent to-cyan-300/[0.03]" />

    <div className="relative z-10">

          <div className="mb-7 flex justify-center">
            <img
              src="/images/logo/logo-anapath.png"
              alt="AnaPath JPMP"
              className="h-auto max-h-20 max-w-[260px] object-contain"
            />
          </div>
            <div className="mb-5 text-center">
              <h2 className="text-xl font-bold tracking-[0.2em] text-cyan-300">
                ANATOMIC PATHOLOGY UNIT
              </h2>
            </div>
          {/* Heading */}
          <SignInHeader />

          {/* Functional Login Form */}
          <SignInFormFields />

          {/* Department Footer */}
          <div className="mt-7 border-t border-cyan-100/20 pt-5 text-center">
            <p className="text-xs leading-relaxed text-blue-100/75">
              Pathology and Medical Laboratory Department
            </p>
            <p className="text-xs text-blue-100/75">
              Hospital Sultan Zainal Abidin
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

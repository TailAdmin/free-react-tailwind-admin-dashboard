
import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-[#031b43] bg-center bg-no-repeat"
      style={{
         backgroundImage: "url('/images/login/anapath-hybrid-bg.png')",
         backgroundSize: "100% 100%",
         backgroundPosition: "center",
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[#031b43]/10" />

      {/* Login content */}
      <div className="relative z-10 flex min-h-screen w-full items-center justify-end">
        <Outlet />
      </div>
    </div>
  );
}

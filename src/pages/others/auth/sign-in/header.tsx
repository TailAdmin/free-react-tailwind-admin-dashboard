
import { cn } from "@/utils";

export interface SignInHeaderProps {
  title?: string;
  description?: string;
  className?: string;
}

export default function SignInHeader({
  title = "Welcome Back",
  description = "Sign in to your account",
  className,
}: SignInHeaderProps) {
  return (
    <div className={cn("mb-6 text-center", className)}>
      <h1 className="mb-2 text-2xl font-bold tracking-wide text-white">
        {title}
      </h1>

      <p className="text-sm text-blue-100/80">
        {description}
      </p>
    </div>
  );
}

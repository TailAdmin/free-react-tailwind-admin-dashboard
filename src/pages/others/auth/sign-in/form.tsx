
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { EyeCloseIcon, EyeIcon } from "@/icons";
import { supabase } from "@/lib/supabase";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { signInSchema, type SignInFormData } from "./schema";

export default function SignInFormFields() {
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
      keepLoggedIn: false,
    },
    mode: "onTouched",
  });

  const handleFormSubmit = async (data: SignInFormData) => {
    setErrorMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email: data.email.trim(),
      password: data.password,
    });

    if (error) {
      console.error("Supabase login error:", error.message);
      setErrorMessage(error.message);
      return;
    }

    navigate("/", { replace: true });
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-5"
      noValidate
    >
      <Field data-invalid={Boolean(errors.email)}>
        <FieldLabel className="mb-1.5 text-sm font-medium text-white">
          Email Address
        </FieldLabel>

        <InputGroup className="overflow-hidden rounded-xl border border-cyan-200/30 bg-white/10 shadow-inner backdrop-blur-md focus-within:border-cyan-300 focus-within:ring-2 focus-within:ring-cyan-400/20">
          <InputGroupInput
            {...register("email")}
            type="email"
            placeholder="Enter your email address"
            className="!bg-transparent !text-white placeholder:!text-blue-100/50"
            aria-invalid={errors.email ? "true" : undefined}
          />
        </InputGroup>

        <FieldError errors={[errors.email]} />
      </Field>

      <Field data-invalid={Boolean(errors.password)}>
        <FieldLabel className="mb-1.5 text-sm font-medium text-white">
          Password
        </FieldLabel>

        <InputGroup className="overflow-hidden rounded-xl border border-cyan-200/30 bg-white/10 shadow-inner backdrop-blur-md focus-within:border-cyan-300 focus-within:ring-2 focus-within:ring-cyan-400/20">
          <InputGroupInput
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            className="!bg-transparent !text-white placeholder:!text-blue-100/50"
            aria-invalid={errors.password ? "true" : undefined}
          />

          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size="icon-xs"
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="text-cyan-100 hover:text-white"
            >
              {showPassword ? (
                <EyeIcon className="text-current" />
              ) : (
                <EyeCloseIcon className="text-current" />
              )}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>

        <FieldError errors={[errors.password]} />
      </Field>

      <div className="flex items-center justify-between gap-3">
        <Field orientation="horizontal" className="w-auto items-center gap-2">
          <Controller
            control={control}
            name="keepLoggedIn"
            render={({ field }) => (
              <Checkbox
                id="keep-logged-in"
                checked={field.value}
                onCheckedChange={(checked) =>
                  field.onChange(Boolean(checked))
                }
              />
            )}
          />

          <FieldLabel
            htmlFor="keep-logged-in"
            className="cursor-pointer text-xs font-normal text-blue-100/80"
          >
            Keep me logged in
          </FieldLabel>
        </Field>

        <Link
          to="/reset-password"
          className="text-xs font-medium text-cyan-300 transition hover:text-white"
        >
          Forgot password?
        </Link>
      </div>

      {errorMessage && (
        <p
          className="rounded-lg border border-red-300/30 bg-red-500/15 px-3 py-2 text-sm text-red-200"
          role="alert"
        >
          {errorMessage}
        </p>
      )}

      <Button
        className="h-12 w-full rounded-xl border border-cyan-200/40 bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-700 text-base font-semibold text-white shadow-[0_0_22px_rgba(34,211,238,0.35)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(34,211,238,0.55)] disabled:opacity-60"
        size="lg"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Signing In..." : "Sign In"}
      </Button>
    </form>
  );
}

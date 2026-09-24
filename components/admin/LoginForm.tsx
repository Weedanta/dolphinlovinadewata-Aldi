"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "@/app/admin/login/actions";
import { ActionButton } from "@/components/atoms/ActionButton";
import { Stack } from "@/components/atoms/Stack";
import { FieldError } from "@/components/molecules/FieldError";
import { Field, inputClass } from "./Field";

const initial: LoginState = { error: null };

/**
 * Email and password, and nothing else: there is no sign-up link because
 * accounts are made by hand in the Supabase dashboard. The failure message is
 * the same for an unknown email and a wrong password, so the form cannot be
 * used to find out which addresses have an account.
 */
export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initial);

  return (
    <form action={action}>
      <Stack gap="md">
        <Field label="Email">
          {({ id, describedBy }) => (
            <input
              id={id}
              name="email"
              type="email"
              autoComplete="username"
              required
              aria-describedby={describedBy}
              className={inputClass}
            />
          )}
        </Field>
        <Field label="Password">
          {({ id, describedBy }) => (
            <input
              id={id}
              name="password"
              type="password"
              autoComplete="current-password"
              required
              aria-describedby={describedBy}
              className={inputClass}
            />
          )}
        </Field>

        {state.error ? <FieldError id="login-error">{state.error}</FieldError> : null}

        <ActionButton type="submit" variant="primary" disabled={pending} className="w-full">
          {pending ? "Memeriksa..." : "Masuk"}
        </ActionButton>
      </Stack>
    </form>
  );
}

'use client';

import { Alert, Button, Field, Input } from '@minhaclasse/ui';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { z } from 'zod';
import { authClient } from '@/lib/auth-client';
import { authErrorMessage } from '@/lib/auth-errors';

const schema = z.object({
  name: z.string().trim().min(2, 'Digite seu nome'),
  email: z.email('Digite um e-mail válido'),
  password: z.string().min(8, 'Use pelo menos 8 caracteres').max(128, 'Use no máximo 128 caracteres'),
  terms: z.literal(true, 'Aceite os termos para continuar'),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

export function SignUpForm() {
  const router = useRouter();
  const [values, setValues] = useState({ name: '', email: '', password: '', terms: false });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as keyof Errors] ??= issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: parsed.data.name,
      email: parsed.data.email,
      password: parsed.data.password,
      callbackURL: '/onboarding',
    });
    if (error) {
      setFormError(authErrorMessage(error));
      setLoading(false);
      return;
    }
    router.push(`/verificar-email?email=${encodeURIComponent(parsed.data.email)}`);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      {formError && <Alert tone="danger">{formError}</Alert>}
      <Field id="name" label="Seu nome" error={errors.name}>
        <Input id="name" autoComplete="name" value={values.name} invalid={!!errors.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })} />
      </Field>
      <Field id="email" label="E-mail" error={errors.email}>
        <Input id="email" type="email" autoComplete="email" value={values.email} invalid={!!errors.email}
          onChange={(e) => setValues({ ...values, email: e.target.value })} />
      </Field>
      <Field id="password" label="Senha" error={errors.password} hint="Pelo menos 8 caracteres.">
        <Input id="password" type="password" autoComplete="new-password" value={values.password} invalid={!!errors.password}
          onChange={(e) => setValues({ ...values, password: e.target.value })} />
      </Field>
      <div className="grid gap-1.5">
        <label className="flex items-start gap-2.5 text-sm text-ink-soft">
          <input id="terms" type="checkbox" className="mt-0.5 size-4 accent-royal" checked={values.terms}
            onChange={(e) => setValues({ ...values, terms: e.target.checked })} />
          <span>Li e aceito os Termos de uso e a Política de privacidade.</span>
        </label>
        {errors.terms && <p className="text-sm text-danger" role="alert">{errors.terms}</p>}
      </div>
      <Button type="submit" size="lg" loading={loading}>
        Criar conta
      </Button>
    </form>
  );
}

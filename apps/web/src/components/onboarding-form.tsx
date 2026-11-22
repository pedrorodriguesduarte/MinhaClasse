'use client';

import { type SlugAvailability, type TenantSummary, createTenantSchema, slugify } from '@minhaclasse/contracts';
import { Alert, Button, Field, Input } from '@minhaclasse/ui';
import { Check, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type FormEvent, useEffect, useState } from 'react';
import { ApiClientError, apiFetch } from '@/lib/api-client';

export function OnboardingForm({ suggestedName }: { suggestedName: string }) {
  const router = useRouter();
  const [name, setName] = useState(suggestedName);
  const [slug, setSlug] = useState(slugify(suggestedName));
  const [slugEdited, setSlugEdited] = useState(false);
  const [availability, setAvailability] = useState<SlugAvailability | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!slugEdited) setSlug(slugify(name));
  }, [name, slugEdited]);

  // Confere a disponibilidade do endereço enquanto a pessoa digita (com atraso, para não sobrecarregar).
  useEffect(() => {
    setAvailability(null);
    if (slug.length < 3) return;
    const timer = setTimeout(() => {
      apiFetch<SlugAvailability>(`/tenants/slug-availability?slug=${encodeURIComponent(slug)}`)
        .then(setAvailability)
        .catch(() => setAvailability(null));
    }, 350);
    return () => clearTimeout(timer);
  }, [slug]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);
    const parsed = createTenantSchema.safeParse({ name, slug });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const tenant = await apiFetch<TenantSummary>('/tenants', { body: parsed.data });
      router.replace(`/app/${tenant.slug}`);
      router.refresh();
    } catch (error) {
      if (error instanceof ApiClientError) {
        const fields = Object.fromEntries(Object.entries(error.fields).map(([k, v]) => [k, v[0] ?? '']));
        setErrors(fields);
        if (!Object.keys(fields).length) setFormError(error.message);
      } else {
        setFormError('Não foi possível criar o espaço. Tente novamente.');
      }
      setLoading(false);
    }
  }

  const slugHint =
    availability && availability.slug === slug ? (
      availability.available ? (
        <span className="inline-flex items-center gap-1 text-success"><Check className="size-4" aria-hidden="true" /> Disponível</span>
      ) : (
        <span className="inline-flex items-center gap-1 text-danger"><X className="size-4" aria-hidden="true" /> {availability.reason}</span>
      )
    ) : (
      'Letras minúsculas, números e hífens.'
    );

  return (
    <form onSubmit={onSubmit} className="grid gap-6" noValidate>
      {formError && <Alert tone="danger">{formError}</Alert>}
      <Field id="name" label="Nome do espaço" error={errors.name} hint="Seus alunos verão este nome. Ex.: Prof. Marina Matemática">
        <Input id="name" value={name} invalid={!!errors.name} onChange={(e) => setName(e.target.value)} autoFocus />
      </Field>
      <Field id="slug" label="Endereço" error={errors.slug} hint={slugHint}>
        <div className="flex items-stretch overflow-hidden rounded-md border border-line-strong focus-within:border-royal focus-within:ring-3 focus-within:ring-royal/15">
          <span className="flex items-center border-r border-line bg-surface px-3 text-sm text-muted">minhaclasse.com.br/</span>
          <input
            id="slug"
            className="h-11 min-w-0 flex-1 bg-paper px-3 text-[15px] text-ink focus:outline-none"
            value={slug}
            aria-invalid={!!errors.slug || undefined}
            onChange={(e) => {
              setSlugEdited(true);
              setSlug(e.target.value.toLowerCase());
            }}
          />
        </div>
      </Field>
      <Button type="submit" size="lg" loading={loading} disabled={availability?.slug === slug && !availability.available}>
        Criar meu espaço
      </Button>
    </form>
  );
}

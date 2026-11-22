import { Injectable, type PipeTransform } from '@nestjs/common';
import type { FieldErrors } from '@minhaclasse/contracts';
import type { z } from 'zod';
import { AppError } from './app-error.js';

/** Valida e normaliza a entrada com o mesmo schema Zod usado no frontend. */
@Injectable()
export class ZodPipe<S extends z.ZodType> implements PipeTransform<unknown, z.infer<S>> {
  constructor(private readonly schema: S) {}

  transform(value: unknown): z.infer<S> {
    const result = this.schema.safeParse(value);
    if (result.success) return result.data;

    const fields: FieldErrors = {};
    for (const issue of result.error.issues) {
      const key = issue.path.join('.') || '_';
      (fields[key] ??= []).push(issue.message);
    }
    throw AppError.validation(fields);
  }
}

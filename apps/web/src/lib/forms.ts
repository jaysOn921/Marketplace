import { createTranslator, FORM_MESSAGES_SW } from '@tzed/shared';
import i18n from 'i18next';
import type { z } from 'zod';
import { ApiRequestError } from './api';

const toSwahili = createTranslator(FORM_MESSAGES_SW);
/** The shared schemas write their messages in English; show them in the site language. */
const formMessage = (message: string) => (i18n.language === 'sw' ? toSwahili(message) : message);

export type FieldErrors = Record<string, string>;

/**
 * Brings the first field with an error into view and focuses it, once it's marked. On a phone
 * the button is often far below the field, and nothing would seem to happen otherwise.
 */
function focusFirstError() {
  setTimeout(() => {
    const field = document.querySelector<HTMLElement>(
      'main :is([aria-invalid="true"], [data-invalid="true"])',
    );
    const target = field?.matches('input, select, textarea')
      ? field
      : field?.querySelector('input');
    target?.focus({ preventScroll: true });
    field?.scrollIntoView?.({ block: 'center' });
  });
}

/** Validates with a shared schema; returns the parsed data or field errors (first per field). */
export function validate<S extends z.ZodType>(
  schema: S,
  values: unknown,
): { data: z.output<S>; errors: null } | { data: null; errors: FieldErrors } {
  const result = schema.safeParse(values);
  if (result.success) return { data: result.data, errors: null };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join('.') || '_';
    errors[key] ??= formMessage(issue.message);
  }
  focusFirstError();
  return { data: null, errors };
}

/** Field errors and a top-level message from a failed API call. */
export function apiErrors(err: unknown): { fields: FieldErrors; message: string | null } {
  if (err instanceof ApiRequestError) {
    const fields = err.fields;
    return { fields, message: Object.keys(fields).length ? null : err.message };
  }
  return { fields: {}, message: err ? i18n.t('common.error') : null };
}

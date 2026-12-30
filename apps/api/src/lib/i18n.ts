import type { Request } from 'express';
import { createTranslator, FORM_MESSAGES_SW } from '@tzed/shared';
import { SW } from './i18n-sw.js';

export type Locale = 'en' | 'sw';

/** The site language a request asks for (the web app sends Accept-Language: en or sw). */
export function requestLocale(req: Pick<Request, 'get'>): Locale {
  return localeFrom(req.get('accept-language'));
}

export function localeFrom(value: string | null | undefined): Locale {
  return value?.trim().toLowerCase().startsWith('sw') ? 'sw' : 'en';
}

const toSwahili = createTranslator({ ...FORM_MESSAGES_SW, ...SW });

/** English server text in the given language; text with no translation stays English. */
export function translate(text: string, locale: Locale): string {
  return locale === 'en' ? text : toSwahili(text);
}

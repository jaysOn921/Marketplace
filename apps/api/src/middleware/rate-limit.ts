import type { Request } from 'express';
import { ipKeyGenerator, rateLimit } from 'express-rate-limit';
import type { ApiError } from '@tzed/shared';
import { requestLocale, translate } from '../lib/i18n.js';

const rateLimited = (req: Request, message: string): ApiError => ({
  error: { code: 'RATE_LIMITED', message: translate(message, requestLocale(req)) },
});

function limiter(windowMinutes: number, limit: number, key?: (req: Request) => string) {
  return rateLimit({
    windowMs: windowMinutes * 60_000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    keyGenerator: (req) => ipKeyGenerator(req.ip ?? '') + (key ? `:${key(req)}` : ''),
    handler: (req, res) =>
      res
        .status(429)
        .json(rateLimited(req, 'Too many attempts. Please wait a few minutes and try again.')),
  });
}

const emailOf = (req: Request) =>
  String(req.body?.email ?? '')
    .trim()
    .toLowerCase();

export function createRateLimits() {
  return {
    /** Per IP + email, so one attacker can't lock everyone out and can't brute-force one account. */
    login: limiter(15, 10, emailOf),
    register: limiter(60, 10),
    /** Password reset and verification emails. */
    email: limiter(60, 5),
  };
}

export type RateLimits = ReturnType<typeof createRateLimits>;

/** Per-user (or per-IP for guests) limit; disabled when `enabled` is false (tests). */
export function userLimiter(
  enabled: boolean,
  windowMinutes: number,
  limit: number,
  message: string,
) {
  if (!enabled) return (_req: unknown, _res: unknown, next: () => void) => next();
  return rateLimit({
    windowMs: windowMinutes * 60_000,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    keyGenerator: (req) => (req.user ? `u${req.user.id}` : ipKeyGenerator(req.ip ?? '')),
    handler: (req, res) => res.status(429).json(rateLimited(req, message)),
  });
}

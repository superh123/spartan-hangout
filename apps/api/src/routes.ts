import { Router } from 'express';
import type { AppDeps } from './deps.js';
import { healthHandler } from './health.js';

/** Reconstructed scaffold: feature routes are restored at integration. */
export function createApiRouter(_deps: AppDeps) {
  const router = Router();
  router.get('/health', healthHandler);
  return router;
}

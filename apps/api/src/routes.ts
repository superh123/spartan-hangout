import { Router } from 'express';
import type { AppDeps } from './deps.js';
import { healthHandler } from './health.js';
import { createAuthModule } from './modules/auth/auth.routes.js';
import { createActivitiesRouter } from './modules/activities/activities.routes.js';
import { createUsersRouter } from './modules/users/users.routes.js';

export function createApiRouter(deps: AppDeps) {
  const router = Router();

  const auth = createAuthModule(deps);

  // Load the user's session before protected feature routes.
  router.use(auth.sessionMiddleware);

  router.get('/health', healthHandler);

  router.use('/auth', auth.router);
  router.use('/activities', createActivitiesRouter(deps));
  router.use('/users', createUsersRouter(deps));

  return router;
}

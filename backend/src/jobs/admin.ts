import { logger } from '../logger.js';
import { drainAdminJobRequests } from '../services/admin/job-requests.js';
import { deliverBroadcasts } from '../services/admin/broadcasts.js';
import { expireDiagnosticRecords } from '../services/admin/diagnostics.js';

export function startAdminWorkers() {
  const tick = () => {
    void Promise.allSettled([
      drainAdminJobRequests(),
      deliverBroadcasts(),
      expireDiagnosticRecords(),
    ]).then((results) => {
      for (const result of results)
        if (result.status === 'rejected')
          logger.error({ err: result.reason }, 'Administrator worker will retry');
    });
  };
  const timer = setInterval(tick, 5000);
  timer.unref();
  tick();
  return () => clearInterval(timer);
}

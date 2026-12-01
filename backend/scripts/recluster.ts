import { db } from '../src/db/client.js';
import { monitoredJob } from '../src/services/monitoring.js';
import { clusterStories } from '../src/services/stories.js';
import { synchronizeEvents } from '../src/services/events.js';
import { precomputeNewsRankings } from '../src/services/news.js';
try {
  const result = await monitoredJob(
    'news-recluster',
    async () => {
      const result = await clusterStories();
      await synchronizeEvents({ backfill: true, emit: true });
      await precomputeNewsRankings();
      return result;
    },
    'manual',
  );
  console.log(JSON.stringify(result ?? { skipped: true }));
} finally {
  await db.$disconnect();
}

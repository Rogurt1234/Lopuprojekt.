-- CreateTable
CREATE TABLE "FeedFetch" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sourceId" TEXT NOT NULL,
    "startedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'running',
    "createdCount" INTEGER NOT NULL DEFAULT 0,
    "upstreamNewestAt" DATETIME,
    "error" TEXT,
    CONSTRAINT "FeedFetch_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "NewsSource" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "NewsFilter" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "NewsFilter_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "NewsRanking" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT,
    "fingerprint" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" DATETIME NOT NULL
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Article" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sourceId" TEXT NOT NULL,
    "guid" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "imageUrl" TEXT,
    "topic" TEXT,
    "publishedAt" DATETIME NOT NULL,
    "fetchedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "firstSeenAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reEmittedAt" DATETIME,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "normalizedUrl" TEXT,
    "normalizedTitle" TEXT NOT NULL DEFAULT '',
    "region" TEXT NOT NULL DEFAULT 'ee',
    "category" TEXT NOT NULL DEFAULT 'world',
    "storyId" TEXT,
    CONSTRAINT "Article_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "NewsSource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Article_storyId_fkey" FOREIGN KEY ("storyId") REFERENCES "Story" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Article" ("category", "fetchedAt", "guid", "id", "imageUrl", "normalizedTitle", "normalizedUrl", "publishedAt", "region", "sourceId", "storyId", "summary", "title", "topic", "url") SELECT "category", "fetchedAt", "guid", "id", "imageUrl", "normalizedTitle", "normalizedUrl", "publishedAt", "region", "sourceId", "storyId", "summary", "title", "topic", "url" FROM "Article";
DROP TABLE "Article";
ALTER TABLE "new_Article" RENAME TO "Article";
CREATE UNIQUE INDEX "Article_guid_key" ON "Article"("guid");
CREATE UNIQUE INDEX "Article_url_key" ON "Article"("url");
CREATE UNIQUE INDEX "Article_normalizedUrl_key" ON "Article"("normalizedUrl");
CREATE INDEX "Article_publishedAt_id_idx" ON "Article"("publishedAt", "id");
CREATE INDEX "Article_sourceId_publishedAt_idx" ON "Article"("sourceId", "publishedAt");
CREATE INDEX "Article_sourceId_normalizedTitle_idx" ON "Article"("sourceId", "normalizedTitle");
CREATE INDEX "Article_region_category_publishedAt_idx" ON "Article"("region", "category", "publishedAt");
CREATE TABLE "new_JobRun" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "startedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" DATETIME,
    "status" TEXT NOT NULL DEFAULT 'running',
    "error" TEXT,
    "trigger" TEXT NOT NULL DEFAULT 'manual'
);
INSERT INTO "new_JobRun" ("error", "finishedAt", "id", "name", "startedAt", "status") SELECT "error", "finishedAt", "id", "name", "startedAt", "status" FROM "JobRun";
DROP TABLE "JobRun";
ALTER TABLE "new_JobRun" RENAME TO "JobRun";
CREATE INDEX "JobRun_startedAt_idx" ON "JobRun"("startedAt");
CREATE INDEX "JobRun_status_finishedAt_idx" ON "JobRun"("status", "finishedAt");
CREATE TABLE "new_ApiCache" (
    "key" TEXT NOT NULL PRIMARY KEY,
    "payload" JSONB NOT NULL,
    "fetchedAt" DATETIME NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real'
);
INSERT INTO "new_ApiCache" ("expiresAt", "fetchedAt", "key", "payload") SELECT "expiresAt", "fetchedAt", "key", "payload" FROM "ApiCache";
DROP TABLE "ApiCache";
ALTER TABLE "new_ApiCache" RENAME TO "ApiCache";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "FeedFetch_sourceId_startedAt_idx" ON "FeedFetch"("sourceId", "startedAt");

-- CreateIndex
CREATE UNIQUE INDEX "NewsFilter_userId_kind_value_key" ON "NewsFilter"("userId", "kind", "value");

-- CreateIndex
CREATE INDEX "NewsRanking_expiresAt_idx" ON "NewsRanking"("expiresAt");


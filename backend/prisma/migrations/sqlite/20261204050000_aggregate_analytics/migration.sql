-- CreateTable
CREATE TABLE "AnalyticsConsent" (
    "userId" TEXT NOT NULL PRIMARY KEY,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "AnalyticsConsent_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AnalyticsCounter" (
    "origin" TEXT NOT NULL DEFAULT 'real',
    "day" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "feature" TEXT NOT NULL,
    "scene" TEXT NOT NULL DEFAULT '',
    "count" BIGINT NOT NULL DEFAULT 0,

    PRIMARY KEY ("origin", "day", "kind", "feature", "scene")
);

-- CreateTable
CREATE TABLE "AnalyticsBatch" (
    "origin" TEXT NOT NULL DEFAULT 'real',
    "key" TEXT NOT NULL,
    "countsHash" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,

    PRIMARY KEY ("origin", "key")
);

-- CreateIndex
CREATE INDEX "AnalyticsCounter_day_idx" ON "AnalyticsCounter"("day");

-- CreateIndex
CREATE INDEX "AnalyticsBatch_expiresAt_idx" ON "AnalyticsBatch"("expiresAt");


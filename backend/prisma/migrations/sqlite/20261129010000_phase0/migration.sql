-- CreateTable
CREATE TABLE "Instrument" (
    "symbol" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "exchange" TEXT NOT NULL,
    "currency" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'stock',
    "providerSymbol" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true
);

-- CreateTable
CREATE TABLE "PriceHistory" (
    "symbol" TEXT NOT NULL,
    "time" DATETIME NOT NULL,
    "interval" TEXT NOT NULL,
    "open" REAL NOT NULL,
    "high" REAL NOT NULL,
    "low" REAL NOT NULL,
    "close" REAL NOT NULL,
    "volume" REAL,

    PRIMARY KEY ("symbol", "interval", "time")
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
    "normalizedUrl" TEXT,
    "normalizedTitle" TEXT NOT NULL DEFAULT '',
    "region" TEXT NOT NULL DEFAULT 'ee',
    "category" TEXT NOT NULL DEFAULT 'world',
    "storyId" TEXT,
    CONSTRAINT "Article_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "NewsSource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Article" ("fetchedAt", "guid", "id", "imageUrl", "publishedAt", "sourceId", "summary", "title", "topic", "url") SELECT "fetchedAt", "guid", "id", "imageUrl", "publishedAt", "sourceId", "summary", "title", "topic", "url" FROM "Article";
DROP TABLE "Article";
ALTER TABLE "new_Article" RENAME TO "Article";
CREATE UNIQUE INDEX "Article_guid_key" ON "Article"("guid");
CREATE UNIQUE INDEX "Article_url_key" ON "Article"("url");
CREATE UNIQUE INDEX "Article_normalizedUrl_key" ON "Article"("normalizedUrl");
CREATE INDEX "Article_publishedAt_id_idx" ON "Article"("publishedAt", "id");
CREATE INDEX "Article_sourceId_publishedAt_idx" ON "Article"("sourceId", "publishedAt");
CREATE INDEX "Article_sourceId_normalizedTitle_idx" ON "Article"("sourceId", "normalizedTitle");
CREATE INDEX "Article_region_category_publishedAt_idx" ON "Article"("region", "category", "publishedAt");
CREATE TABLE "new_NewsSource" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "feedUrl" TEXT NOT NULL,
    "language" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "region" TEXT NOT NULL DEFAULT 'ee',
    "category" TEXT NOT NULL DEFAULT 'world'
);
INSERT INTO "new_NewsSource" ("active", "feedUrl", "id", "language", "name") SELECT "active", "feedUrl", "id", "language", "name" FROM "NewsSource";
DROP TABLE "NewsSource";
ALTER TABLE "new_NewsSource" RENAME TO "NewsSource";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "PriceHistory_symbol_time_idx" ON "PriceHistory"("symbol", "time");


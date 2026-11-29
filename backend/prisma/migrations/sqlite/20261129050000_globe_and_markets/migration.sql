-- AlterTable
ALTER TABLE "NewsSource" ADD COLUMN "countryIso2" TEXT;

-- CreateTable
CREATE TABLE "GazetteerCountry" (
    "iso2" TEXT NOT NULL PRIMARY KEY,
    "iso3" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameEt" TEXT NOT NULL,
    "lat" REAL NOT NULL,
    "lon" REAL NOT NULL,
    "capital" TEXT,
    "aliases" JSONB NOT NULL,
    "demonymsEn" JSONB NOT NULL,
    "demonymsEt" JSONB NOT NULL
);

-- CreateTable
CREATE TABLE "GazetteerCity" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "nameEt" TEXT NOT NULL,
    "countryIso2" TEXT NOT NULL,
    "lat" REAL NOT NULL,
    "lon" REAL NOT NULL,
    "population" INTEGER NOT NULL,
    "isCapital" BOOLEAN NOT NULL DEFAULT false,
    "aliases" JSONB NOT NULL,
    CONSTRAINT "GazetteerCity_countryIso2_fkey" FOREIGN KEY ("countryIso2") REFERENCES "GazetteerCountry" ("iso2") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "WorldEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "storyId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "importance" INTEGER NOT NULL,
    "isBreaking" BOOLEAN NOT NULL,
    "location" JSONB NOT NULL,
    "countries" JSONB NOT NULL,
    "articleIds" JSONB NOT NULL,
    "outletCount" INTEGER NOT NULL,
    "startedAt" DATETIME NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "signature" TEXT NOT NULL,
    CONSTRAINT "WorldEvent_storyId_fkey" FOREIGN KEY ("storyId") REFERENCES "Story" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "EventOutlet" (
    "storyId" TEXT NOT NULL,
    "outletId" TEXT NOT NULL,
    "countryIso2" TEXT,
    "firstSeenAt" DATETIME NOT NULL,

    PRIMARY KEY ("storyId", "outletId"),
    CONSTRAINT "EventOutlet_storyId_fkey" FOREIGN KEY ("storyId") REFERENCES "Story" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "StreamMessage" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "type" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "symbol" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "origin" TEXT NOT NULL DEFAULT 'real'
);

-- CreateTable
CREATE TABLE "MarketCandle" (
    "symbol" TEXT NOT NULL,
    "interval" TEXT NOT NULL,
    "time" DATETIME NOT NULL,
    "open" REAL NOT NULL,
    "high" REAL NOT NULL,
    "low" REAL NOT NULL,
    "close" REAL NOT NULL,
    "volume" REAL,
    "currency" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "fetchedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "origin" TEXT NOT NULL DEFAULT 'real',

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
    "firstSeenAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reEmittedAt" DATETIME,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "normalizedUrl" TEXT,
    "normalizedTitle" TEXT NOT NULL DEFAULT '',
    "region" TEXT NOT NULL DEFAULT 'ee',
    "category" TEXT NOT NULL DEFAULT 'world',
    "storyId" TEXT,
    "countries" JSONB NOT NULL DEFAULT [],
    "location" JSONB,
    "geoVersion" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "Article_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "NewsSource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Article_storyId_fkey" FOREIGN KEY ("storyId") REFERENCES "Story" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Article" ("category", "fetchedAt", "firstSeenAt", "guid", "id", "imageUrl", "normalizedTitle", "normalizedUrl", "origin", "publishedAt", "reEmittedAt", "region", "sourceId", "storyId", "summary", "title", "topic", "url") SELECT "category", "fetchedAt", "firstSeenAt", "guid", "id", "imageUrl", "normalizedTitle", "normalizedUrl", "origin", "publishedAt", "reEmittedAt", "region", "sourceId", "storyId", "summary", "title", "topic", "url" FROM "Article";
DROP TABLE "Article";
ALTER TABLE "new_Article" RENAME TO "Article";
CREATE UNIQUE INDEX "Article_guid_key" ON "Article"("guid");
CREATE UNIQUE INDEX "Article_url_key" ON "Article"("url");
CREATE UNIQUE INDEX "Article_normalizedUrl_key" ON "Article"("normalizedUrl");
CREATE INDEX "Article_publishedAt_id_idx" ON "Article"("publishedAt", "id");
CREATE INDEX "Article_sourceId_publishedAt_idx" ON "Article"("sourceId", "publishedAt");
CREATE INDEX "Article_sourceId_normalizedTitle_idx" ON "Article"("sourceId", "normalizedTitle");
CREATE INDEX "Article_region_category_publishedAt_idx" ON "Article"("region", "category", "publishedAt");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "GazetteerCity_countryIso2_idx" ON "GazetteerCity"("countryIso2");

-- CreateIndex
CREATE UNIQUE INDEX "WorldEvent_storyId_key" ON "WorldEvent"("storyId");

-- CreateIndex
CREATE INDEX "WorldEvent_updatedAt_importance_idx" ON "WorldEvent"("updatedAt", "importance");

-- CreateIndex
CREATE INDEX "EventOutlet_firstSeenAt_idx" ON "EventOutlet"("firstSeenAt");

-- CreateIndex
CREATE INDEX "StreamMessage_createdAt_idx" ON "StreamMessage"("createdAt");

-- CreateIndex
CREATE INDEX "StreamMessage_symbol_id_idx" ON "StreamMessage"("symbol", "id");

-- Rebuilding Article removes its FTS triggers and can change external-content rowids.
DROP TRIGGER IF EXISTS article_search_insert;
DROP TRIGGER IF EXISTS article_search_delete;
DROP TRIGGER IF EXISTS article_search_update;
DROP TABLE "ArticleSearch";
CREATE VIRTUAL TABLE "ArticleSearch" USING fts5(title,summary,content='Article',content_rowid='rowid',tokenize='unicode61 remove_diacritics 0');
CREATE TRIGGER article_search_insert AFTER INSERT ON "Article" BEGIN
  INSERT INTO "ArticleSearch"(rowid,title,summary) VALUES(new.rowid,new.title,new.summary);
END;
CREATE TRIGGER article_search_delete AFTER DELETE ON "Article" BEGIN
  INSERT INTO "ArticleSearch"("ArticleSearch",rowid,title,summary) VALUES('delete',old.rowid,old.title,old.summary);
END;
CREATE TRIGGER article_search_update AFTER UPDATE OF title,summary ON "Article" BEGIN
  INSERT INTO "ArticleSearch"("ArticleSearch",rowid,title,summary) VALUES('delete',old.rowid,old.title,old.summary);
  INSERT INTO "ArticleSearch"(rowid,title,summary) VALUES(new.rowid,new.title,new.summary);
END;
INSERT INTO "ArticleSearch"("ArticleSearch") VALUES('rebuild');

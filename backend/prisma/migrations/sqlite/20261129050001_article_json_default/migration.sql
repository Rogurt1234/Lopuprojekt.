-- SQLite treats an unquoted [] default as an empty identifier. Repair existing
-- upgraded rows as well as the default, retaining article IDs and saved links.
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
    "countries" JSONB NOT NULL DEFAULT '[]',
    "location" JSONB,
    "geoVersion" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "Article_sourceId_fkey" FOREIGN KEY ("sourceId") REFERENCES "NewsSource" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Article_storyId_fkey" FOREIGN KEY ("storyId") REFERENCES "Story" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Article" (
    "id", "sourceId", "guid", "title", "summary", "url", "imageUrl", "topic",
    "publishedAt", "fetchedAt", "firstSeenAt", "reEmittedAt", "origin", "normalizedUrl",
    "normalizedTitle", "region", "category", "storyId", "countries", "location", "geoVersion"
) SELECT
    "id", "sourceId", "guid", "title", "summary", "url", "imageUrl", "topic",
    "publishedAt", "fetchedAt", "firstSeenAt", "reEmittedAt", "origin", "normalizedUrl",
    "normalizedTitle", "region", "category", "storyId",
    CASE WHEN json_valid("countries") THEN "countries" ELSE '[]' END,
    CASE WHEN json_valid("location") THEN "location" ELSE NULL END,
    CASE WHEN json_valid("countries") THEN "geoVersion" ELSE 0 END
FROM "Article";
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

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
UPDATE "Article" SET "firstSeenAt"="fetchedAt";
UPDATE "Article" SET "origin"='fixture' WHERE "id" LIKE 'fixture-%';
UPDATE "ApiCache" SET "origin"='fixture' WHERE EXISTS (SELECT 1 FROM "ApiCache" WHERE "key"='system:fixtures');

CREATE VIRTUAL TABLE "ArticleTrigram" USING fts5(title,content='Article',content_rowid='rowid',tokenize='trigram');
CREATE TRIGGER article_trigram_insert AFTER INSERT ON "Article" BEGIN
  INSERT INTO "ArticleTrigram"(rowid,title) VALUES(new.rowid,new.title);
END;
CREATE TRIGGER article_trigram_delete AFTER DELETE ON "Article" BEGIN
  INSERT INTO "ArticleTrigram"("ArticleTrigram",rowid,title) VALUES('delete',old.rowid,old.title);
END;
CREATE TRIGGER article_trigram_update AFTER UPDATE OF title ON "Article" BEGIN
  INSERT INTO "ArticleTrigram"("ArticleTrigram",rowid,title) VALUES('delete',old.rowid,old.title);
  INSERT INTO "ArticleTrigram"(rowid,title) VALUES(new.rowid,new.title);
END;
INSERT INTO "ArticleTrigram"("ArticleTrigram") VALUES('rebuild');

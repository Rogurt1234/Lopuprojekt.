-- AlterTable
ALTER TABLE "FeedbackReport" ADD COLUMN "requestHash" TEXT;
ALTER TABLE "FeedbackReport" ADD COLUMN "requestKey" TEXT;

-- CreateTable
CREATE TABLE "ClassifierExample" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "feedbackId" TEXT NOT NULL,
    "articleId" TEXT NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "kind" TEXT NOT NULL,
    "category" TEXT,
    "countryIso2" TEXT,
    "location" JSONB,
    "language" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "contentHash" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ClassifierExample_feedbackId_fkey" FOREIGN KEY ("feedbackId") REFERENCES "FeedbackReport" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ClassifierExample_articleId_fkey" FOREIGN KEY ("articleId") REFERENCES "Article" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "ClassifierExample_feedbackId_key" ON "ClassifierExample"("feedbackId");

-- CreateIndex
CREATE INDEX "ClassifierExample_origin_kind_updatedAt_id_idx" ON "ClassifierExample"("origin", "kind", "updatedAt", "id");

-- CreateIndex
CREATE UNIQUE INDEX "FeedbackReport_requestKey_key" ON "FeedbackReport"("requestKey");


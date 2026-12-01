CREATE TABLE "StoryMerge" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "canonicalId" TEXT NOT NULL,
    "mergedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "StoryMerge_canonicalId_fkey" FOREIGN KEY ("canonicalId") REFERENCES "Story" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "StoryMerge_canonicalId_idx" ON "StoryMerge"("canonicalId");

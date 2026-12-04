-- CreateTable
CREATE TABLE "SourceQualitySample" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sourceId" TEXT NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "observedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "itemCount" INTEGER NOT NULL,
    "inputCount" INTEGER,
    "invalidCount" INTEGER,
    "duplicateCount" INTEGER,
    "parseError" BOOLEAN,
    "success" BOOLEAN NOT NULL,
    "newestItemAt" DATETIME,
    "implausible" BOOLEAN NOT NULL DEFAULT false,
    "errorCode" TEXT
);

-- CreateTable
CREATE TABLE "SourceQualityAlert" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sourceId" TEXT NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "code" TEXT NOT NULL,
    "severity" TEXT NOT NULL,
    "openedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastSeenAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "acknowledgedAt" DATETIME,
    "resolvedAt" DATETIME
);

-- CreateIndex
CREATE INDEX "SourceQualitySample_origin_sourceId_observedAt_idx" ON "SourceQualitySample"("origin", "sourceId", "observedAt");

-- CreateIndex
CREATE INDEX "SourceQualitySample_observedAt_idx" ON "SourceQualitySample"("observedAt");

-- CreateIndex
CREATE INDEX "SourceQualityAlert_origin_resolvedAt_openedAt_id_idx" ON "SourceQualityAlert"("origin", "resolvedAt", "openedAt", "id");

-- CreateIndex
CREATE UNIQUE INDEX "SourceQualityAlert_origin_sourceId_code_key" ON "SourceQualityAlert"("origin", "sourceId", "code");


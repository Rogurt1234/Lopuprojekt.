-- CreateTable
CREATE TABLE "Experiment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "key" TEXT NOT NULL,
    "title" JSONB NOT NULL,
    "unit" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "conversion" TEXT NOT NULL,
    "startsAt" DATETIME NOT NULL,
    "endsAt" DATETIME NOT NULL,
    "variants" JSONB NOT NULL,
    "salt" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "revision" INTEGER NOT NULL DEFAULT 1,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ExperimentCounter" (
    "origin" TEXT NOT NULL,
    "experimentId" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "variantId" TEXT NOT NULL,
    "exposures" BIGINT NOT NULL DEFAULT 0,
    "conversions" BIGINT NOT NULL DEFAULT 0,

    PRIMARY KEY ("origin", "experimentId", "day", "variantId"),
    CONSTRAINT "ExperimentCounter_experimentId_fkey" FOREIGN KEY ("experimentId") REFERENCES "Experiment" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ExperimentLedger" (
    "origin" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "experimentId" TEXT NOT NULL,
    "variantId" TEXT NOT NULL,
    "converted" BOOLEAN NOT NULL DEFAULT false,
    "expiresAt" DATETIME NOT NULL,

    PRIMARY KEY ("origin", "key"),
    CONSTRAINT "ExperimentLedger_experimentId_fkey" FOREIGN KEY ("experimentId") REFERENCES "Experiment" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "Experiment_origin_status_startsAt_endsAt_idx" ON "Experiment"("origin", "status", "startsAt", "endsAt");

-- CreateIndex
CREATE INDEX "Experiment_origin_createdAt_id_idx" ON "Experiment"("origin", "createdAt", "id");

-- CreateIndex
CREATE UNIQUE INDEX "Experiment_origin_key_key" ON "Experiment"("origin", "key");

-- CreateIndex
CREATE INDEX "ExperimentCounter_day_idx" ON "ExperimentCounter"("day");

-- CreateIndex
CREATE INDEX "ExperimentLedger_expiresAt_idx" ON "ExperimentLedger"("expiresAt");


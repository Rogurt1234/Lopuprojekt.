-- CreateTable
CREATE TABLE "ForecastObservation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "provider" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "area" TEXT NOT NULL,
    "pointId" TEXT NOT NULL DEFAULT '',
    "validAt" DATETIME NOT NULL,
    "to" DATETIME NOT NULL,
    "issuedAt" DATETIME,
    "availableAt" DATETIME NOT NULL,
    "provenance" TEXT NOT NULL,
    "values" JSONB NOT NULL,
    "ingestedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "origin" TEXT NOT NULL DEFAULT 'real'
);

-- CreateTable
CREATE TABLE "ForecastSource" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "configured" BOOLEAN NOT NULL DEFAULT true,
    "available" BOOLEAN NOT NULL DEFAULT false,
    "lastAttemptAt" DATETIME,
    "lastSuccessAt" DATETIME,
    "lastError" TEXT,
    "attribution" TEXT NOT NULL,
    "licenseUrl" TEXT NOT NULL,
    "gaps" JSONB NOT NULL
);

-- CreateTable
CREATE TABLE "ForecastCheckpoint" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "kind" TEXT NOT NULL,
    "from" DATETIME NOT NULL,
    "to" DATETIME NOT NULL,
    "completedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "rows" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "ForecastRun" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "kind" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'running',
    "startedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" DATETIME,
    "error" TEXT,
    "details" JSONB
);

-- CreateTable
CREATE TABLE "ForecastModel" (
    "version" TEXT NOT NULL PRIMARY KEY,
    "status" TEXT NOT NULL DEFAULT 'candidate',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "trainedThrough" DATETIME,
    "reason" TEXT,
    "artifactHash" TEXT NOT NULL,
    "report" JSONB NOT NULL,
    "horizons" JSONB NOT NULL
);

-- CreateTable
CREATE TABLE "ForecastSnapshot" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "modelVersion" TEXT NOT NULL,
    "generatedAt" DATETIME NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "payload" JSONB NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real'
);

-- CreateTable
CREATE TABLE "ForecastSettings" (
    "userId" TEXT NOT NULL PRIMARY KEY,
    "notifyChanges" BOOLEAN NOT NULL DEFAULT false,
    "minChangeCentsKwh" REAL NOT NULL DEFAULT 2,
    "minChangePercent" REAL NOT NULL DEFAULT 25,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ForecastSettings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ForecastNoticeState" (
    "userId" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "snapshotId" TEXT NOT NULL,
    "avgFinalCentsKwh" REAL NOT NULL,
    "tariffFingerprint" TEXT NOT NULL,
    "notifiedKey" TEXT,
    "updatedAt" DATETIME NOT NULL,

    PRIMARY KEY ("userId", "date"),
    CONSTRAINT "ForecastNoticeState_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "ForecastObservation_kind_area_validAt_idx" ON "ForecastObservation"("kind", "area", "validAt");

-- CreateIndex
CREATE INDEX "ForecastObservation_provider_pointId_validAt_idx" ON "ForecastObservation"("provider", "pointId", "validAt");

-- CreateIndex
CREATE INDEX "ForecastObservation_availableAt_idx" ON "ForecastObservation"("availableAt");

-- CreateIndex
CREATE INDEX "ForecastCheckpoint_kind_from_idx" ON "ForecastCheckpoint"("kind", "from");

-- CreateIndex
CREATE INDEX "ForecastRun_startedAt_idx" ON "ForecastRun"("startedAt");

-- CreateIndex
CREATE INDEX "ForecastModel_status_createdAt_idx" ON "ForecastModel"("status", "createdAt");

-- CreateIndex
CREATE INDEX "ForecastSnapshot_generatedAt_idx" ON "ForecastSnapshot"("generatedAt");

-- CreateIndex
CREATE INDEX "ForecastSnapshot_expiresAt_idx" ON "ForecastSnapshot"("expiresAt");

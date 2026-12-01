-- CreateTable
CREATE TABLE "HomeIntegration" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "transport" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "deviceId" TEXT,
    "secret" TEXT NOT NULL,
    "config" JSONB NOT NULL,
    "connected" BOOLEAN NOT NULL DEFAULT false,
    "automationReady" BOOLEAN NOT NULL DEFAULT false,
    "truncated" BOOLEAN NOT NULL DEFAULT false,
    "lastSuccessAt" DATETIME,
    "lastError" TEXT,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "HomeIntegration_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "HomeEntity" (
    "integrationId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "observedAt" DATETIME NOT NULL,
    "onSinceAt" DATETIME,

    PRIMARY KEY ("integrationId", "entityId"),
    CONSTRAINT "HomeEntity_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "HomeIntegration" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "HomeAction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "integrationId" TEXT,
    "entityId" TEXT,
    "deviceId" TEXT,
    "generation" INTEGER,
    "kind" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'queued',
    "priority" INTEGER NOT NULL DEFAULT 2,
    "requestKey" TEXT NOT NULL,
    "requestHash" TEXT NOT NULL,
    "request" TEXT NOT NULL,
    "result" JSONB,
    "error" TEXT,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "nextAttemptAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "leaseUntil" DATETIME,
    "claimToken" TEXT,
    "expiresAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" DATETIME,
    CONSTRAINT "HomeAction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "HomeAction_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "HomeIntegration" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AutomationRule" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "integrationId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "params" JSONB NOT NULL,
    "overrideMode" TEXT NOT NULL DEFAULT 'auto',
    "overrideUntil" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "AutomationRule_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "AutomationRule_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "HomeIntegration" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AutomationPlan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ruleId" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "fingerprint" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "AutomationPlan_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "AutomationRule" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AutomationAction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ruleId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "on" BOOLEAN NOT NULL,
    "plannedAt" DATETIME NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'queued',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "homeActionId" TEXT,
    "error" TEXT,
    "finishedAt" DATETIME,
    CONSTRAINT "AutomationAction_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "AutomationRule" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AutomationEnergyDay" (
    "ruleId" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "kwh" REAL NOT NULL DEFAULT 0,
    "shiftedKwh" REAL NOT NULL DEFAULT 0,
    "costEur" REAL NOT NULL DEFAULT 0,
    "uniformCostEur" REAL NOT NULL DEFAULT 0,
    "unpricedKwh" REAL NOT NULL DEFAULT 0,
    "meterReadings" INTEGER NOT NULL DEFAULT 0,
    "powerReadings" INTEGER NOT NULL DEFAULT 0,
    "coverageMinutes" REAL NOT NULL DEFAULT 0,

    PRIMARY KEY ("ruleId", "date"),
    CONSTRAINT "AutomationEnergyDay_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "AutomationRule" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AutomationRuntimeDay" (
    "ruleId" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "minutes" REAL NOT NULL DEFAULT 0,

    PRIMARY KEY ("ruleId", "date"),
    CONSTRAINT "AutomationRuntimeDay_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "AutomationRule" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "HomeIntegration_key_key" ON "HomeIntegration"("key");

-- CreateIndex
CREATE INDEX "HomeIntegration_userId_kind_idx" ON "HomeIntegration"("userId", "kind");

-- CreateIndex
CREATE INDEX "HomeIntegration_deviceId_idx" ON "HomeIntegration"("deviceId");

-- CreateIndex
CREATE UNIQUE INDEX "HomeAction_requestKey_key" ON "HomeAction"("requestKey");

-- CreateIndex
CREATE INDEX "HomeAction_deviceId_generation_status_nextAttemptAt_idx" ON "HomeAction"("deviceId", "generation", "status", "nextAttemptAt");

-- CreateIndex
CREATE INDEX "HomeAction_status_expiresAt_idx" ON "HomeAction"("status", "expiresAt");

-- CreateIndex
CREATE INDEX "HomeAction_status_priority_createdAt_idx" ON "HomeAction"("status", "priority", "createdAt");

-- CreateIndex
CREATE INDEX "HomeAction_userId_createdAt_idx" ON "HomeAction"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "AutomationRule_userId_enabled_idx" ON "AutomationRule"("userId", "enabled");

-- CreateIndex
CREATE UNIQUE INDEX "AutomationRule_integrationId_entityId_key" ON "AutomationRule"("integrationId", "entityId");

-- CreateIndex
CREATE UNIQUE INDEX "AutomationPlan_ruleId_date_key" ON "AutomationPlan"("ruleId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "AutomationAction_key_key" ON "AutomationAction"("key");

-- CreateIndex
CREATE INDEX "AutomationAction_status_plannedAt_idx" ON "AutomationAction"("status", "plannedAt");

-- CreateIndex
CREATE INDEX "AutomationAction_ruleId_plannedAt_id_idx" ON "AutomationAction"("ruleId", "plannedAt", "id");

-- AlterTable
ALTER TABLE "User" ADD COLUMN "disabledAt" DATETIME;

-- CreateTable
CREATE TABLE "AdministrationLock" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "revision" INTEGER NOT NULL DEFAULT 0
);

-- CreateTable
CREATE TABLE "AdminAudit" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "actorId" TEXT,
    "method" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "targetType" TEXT,
    "targetId" TEXT,
    "requestId" TEXT NOT NULL,
    "status" INTEGER,
    "errorCode" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finishedAt" DATETIME,
    CONSTRAINT "AdminAudit_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FeatureFlag" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "key" TEXT NOT NULL,
    "environment" TEXT NOT NULL,
    "scopeType" TEXT NOT NULL,
    "scopeId" TEXT NOT NULL DEFAULT '',
    "enabled" BOOLEAN NOT NULL,
    "rolloutPercent" INTEGER NOT NULL DEFAULT 100,
    "revision" INTEGER NOT NULL DEFAULT 1,
    "createdById" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "FeatureFlag_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AdminJobRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "requestedById" TEXT,
    "status" TEXT NOT NULL DEFAULT 'queued',
    "jobRunId" TEXT,
    "errorCode" TEXT,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "leaseUntil" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "startedAt" DATETIME,
    "finishedAt" DATETIME,
    CONSTRAINT "AdminJobRequest_requestedById_fkey" FOREIGN KEY ("requestedById") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "AdminJobRequest_jobRunId_fkey" FOREIGN KEY ("jobRunId") REFERENCES "JobRun" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AdminBroadcast" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "authorId" TEXT,
    "text" JSONB NOT NULL,
    "targetKind" TEXT NOT NULL,
    "recipientCount" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" DATETIME NOT NULL,
    "cancelledAt" DATETIME,
    CONSTRAINT "AdminBroadcast_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AdminBroadcastRecipient" (
    "broadcastId" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "generation" INTEGER NOT NULL,
    "announcedAt" DATETIME,

    PRIMARY KEY ("broadcastId", "deviceId", "generation"),
    CONSTRAINT "AdminBroadcastRecipient_broadcastId_fkey" FOREIGN KEY ("broadcastId") REFERENCES "AdminBroadcast" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "AdminBroadcastRecipient_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "StoryCuration" (
    "storyId" TEXT NOT NULL PRIMARY KEY,
    "actorId" TEXT,
    "mode" TEXT NOT NULL,
    "priority" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    CONSTRAINT "StoryCuration_storyId_fkey" FOREIGN KEY ("storyId") REFERENCES "Story" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "StoryCuration_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "FeedbackReport" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reporterKind" TEXT NOT NULL,
    "reporterUserId" TEXT,
    "reporterDeviceId" TEXT,
    "generation" INTEGER,
    "itemType" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "issue" TEXT NOT NULL,
    "comment" TEXT NOT NULL,
    "context" JSONB NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'open',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "FeedbackReport_reporterUserId_fkey" FOREIGN KEY ("reporterUserId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "FeedbackReport_reporterDeviceId_fkey" FOREIGN KEY ("reporterDeviceId") REFERENCES "Device" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DeviceLogConsent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "deviceId" TEXT NOT NULL,
    "generation" INTEGER NOT NULL,
    "ownerId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" DATETIME NOT NULL,
    "usedAt" DATETIME,
    "revokedAt" DATETIME,
    CONSTRAINT "DeviceLogConsent_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "DeviceLogConsent_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DeviceLogRequest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "deviceId" TEXT NOT NULL,
    "generation" INTEGER NOT NULL,
    "consentId" TEXT NOT NULL,
    "requestedById" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "reason" TEXT,
    "records" JSONB NOT NULL DEFAULT [],
    "resultHash" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" DATETIME NOT NULL,
    "completedAt" DATETIME,
    CONSTRAINT "DeviceLogRequest_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "DeviceLogRequest_consentId_fkey" FOREIGN KEY ("consentId") REFERENCES "DeviceLogConsent" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "DeviceLogRequest_requestedById_fkey" FOREIGN KEY ("requestedById") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "AdminAudit_createdAt_id_idx" ON "AdminAudit"("createdAt", "id");

-- CreateIndex
CREATE INDEX "AdminAudit_actorId_createdAt_idx" ON "AdminAudit"("actorId", "createdAt");

-- CreateIndex
CREATE INDEX "AdminAudit_targetType_targetId_idx" ON "AdminAudit"("targetType", "targetId");

-- CreateIndex
CREATE INDEX "FeatureFlag_scopeType_scopeId_idx" ON "FeatureFlag"("scopeType", "scopeId");

-- CreateIndex
CREATE UNIQUE INDEX "FeatureFlag_key_environment_scopeType_scopeId_key" ON "FeatureFlag"("key", "environment", "scopeType", "scopeId");

-- CreateIndex
CREATE UNIQUE INDEX "AdminJobRequest_jobRunId_key" ON "AdminJobRequest"("jobRunId");

-- CreateIndex
CREATE INDEX "AdminJobRequest_status_createdAt_idx" ON "AdminJobRequest"("status", "createdAt");

-- CreateIndex
CREATE INDEX "AdminJobRequest_requestedById_createdAt_idx" ON "AdminJobRequest"("requestedById", "createdAt");

-- CreateIndex
CREATE INDEX "AdminBroadcast_createdAt_id_idx" ON "AdminBroadcast"("createdAt", "id");

-- CreateIndex
CREATE INDEX "AdminBroadcast_expiresAt_idx" ON "AdminBroadcast"("expiresAt");

-- CreateIndex
CREATE INDEX "AdminBroadcast_authorId_idx" ON "AdminBroadcast"("authorId");

-- CreateIndex
CREATE INDEX "AdminBroadcastRecipient_deviceId_generation_idx" ON "AdminBroadcastRecipient"("deviceId", "generation");

-- CreateIndex
CREATE INDEX "AdminBroadcastRecipient_announcedAt_idx" ON "AdminBroadcastRecipient"("announcedAt");

-- CreateIndex
CREATE INDEX "StoryCuration_expiresAt_mode_idx" ON "StoryCuration"("expiresAt", "mode");

-- CreateIndex
CREATE INDEX "FeedbackReport_status_createdAt_id_idx" ON "FeedbackReport"("status", "createdAt", "id");

-- CreateIndex
CREATE INDEX "FeedbackReport_reporterUserId_createdAt_idx" ON "FeedbackReport"("reporterUserId", "createdAt");

-- CreateIndex
CREATE INDEX "FeedbackReport_reporterDeviceId_generation_idx" ON "FeedbackReport"("reporterDeviceId", "generation");

-- CreateIndex
CREATE INDEX "DeviceLogConsent_deviceId_generation_expiresAt_idx" ON "DeviceLogConsent"("deviceId", "generation", "expiresAt");

-- CreateIndex
CREATE INDEX "DeviceLogConsent_ownerId_idx" ON "DeviceLogConsent"("ownerId");

-- CreateIndex
CREATE UNIQUE INDEX "DeviceLogRequest_consentId_key" ON "DeviceLogRequest"("consentId");

-- CreateIndex
CREATE INDEX "DeviceLogRequest_deviceId_generation_status_idx" ON "DeviceLogRequest"("deviceId", "generation", "status");

-- CreateIndex
CREATE INDEX "DeviceLogRequest_expiresAt_idx" ON "DeviceLogRequest"("expiresAt");

-- CreateIndex
CREATE INDEX "JobRun_name_startedAt_idx" ON "JobRun"("name", "startedAt");

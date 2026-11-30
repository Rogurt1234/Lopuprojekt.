-- AlterTable
ALTER TABLE "StreamMessage" ADD COLUMN "deviceGeneration" INTEGER;
ALTER TABLE "StreamMessage" ADD COLUMN "recipientDeviceId" TEXT;

-- CreateTable
CREATE TABLE "GuestSession" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "preferences" JSONB NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "progress" JSONB,
    "promptedAt" DATETIME,
    "expiresAt" DATETIME NOT NULL,
    "consumedAt" DATETIME
);

-- CreateTable
CREATE TABLE "AccountToken" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AccountToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Device" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "serialHash" TEXT NOT NULL,
    "serialSuffix" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "ownerId" TEXT,
    "generation" INTEGER NOT NULL DEFAULT 0,
    "name" TEXT NOT NULL DEFAULT 'Hommik',
    "room" TEXT,
    "settings" JSONB NOT NULL,
    "health" JSONB,
    "lastSeenAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Device_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "PairingCode" (
    "hash" TEXT NOT NULL PRIMARY KEY,
    "deviceId" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    CONSTRAINT "PairingCode_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DevicePlan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "deviceId" TEXT NOT NULL,
    "generation" INTEGER NOT NULL,
    "cacheKey" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    CONSTRAINT "DevicePlan_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DeviceAction" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "deviceId" TEXT NOT NULL,
    "generation" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" DATETIME NOT NULL,
    "status" TEXT,
    "error" TEXT,
    CONSTRAINT "DeviceAction_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DeviceRelease" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "version" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "downloadUrl" TEXT NOT NULL,
    "sha256" TEXT NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "rolloutPercent" INTEGER NOT NULL,
    "rollback" BOOLEAN NOT NULL DEFAULT false,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "DeviceEngagement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "deviceId" TEXT NOT NULL,
    "generation" INTEGER NOT NULL,
    "type" TEXT NOT NULL,
    "sceneId" TEXT NOT NULL,
    "articleId" TEXT,
    "occurredAt" DATETIME NOT NULL,
    CONSTRAINT "DeviceEngagement_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DeviceShown" (
    "deviceId" TEXT NOT NULL,
    "generation" INTEGER NOT NULL,
    "storyKey" TEXT NOT NULL,
    "shownAt" DATETIME NOT NULL,
    "outletCount" INTEGER NOT NULL,
    "importance" INTEGER NOT NULL,
    "isBreaking" BOOLEAN NOT NULL,

    PRIMARY KEY ("deviceId", "generation", "storyKey"),
    CONSTRAINT "DeviceShown_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "InterestWeight" (
    "userId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "weight" REAL NOT NULL,
    "updatedAt" DATETIME NOT NULL,

    PRIMARY KEY ("userId", "kind", "value"),
    CONSTRAINT "InterestWeight_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ShortLink" (
    "code" TEXT NOT NULL PRIMARY KEY,
    "deviceId" TEXT NOT NULL,
    "generation" INTEGER NOT NULL,
    "articleId" TEXT NOT NULL,
    "scannedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ShortLink_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "role" TEXT NOT NULL DEFAULT 'user',
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "onboardingStatus" TEXT NOT NULL DEFAULT 'pending',
    "onboardingCompletedAt" DATETIME,
    "onboardingSkippedAt" DATETIME,
    "onboardingProgress" JSONB
);
INSERT INTO "new_User" ("createdAt", "displayName", "email", "id", "passwordHash", "role") SELECT "createdAt", "displayName", "email", "id", "passwordHash", "role" FROM "User";
DROP TABLE "User";
ALTER TABLE "new_User" RENAME TO "User";
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE TABLE "new_Session" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "onboardingEligible" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Session" ("createdAt", "expiresAt", "id", "userId") SELECT "createdAt", "expiresAt", "id", "userId" FROM "Session";
DROP TABLE "Session";
ALTER TABLE "new_Session" RENAME TO "Session";
CREATE INDEX "Session_expiresAt_idx" ON "Session"("expiresAt");
CREATE INDEX "Session_userId_idx" ON "Session"("userId");
CREATE TABLE "new_Preferences" (
    "userId" TEXT NOT NULL PRIMARY KEY,
    "cityId" TEXT NOT NULL DEFAULT 'tallinn',
    "sources" JSONB NOT NULL,
    "topics" JSONB NOT NULL,
    "watchlist" JSONB NOT NULL,
    "layout" JSONB NOT NULL,
    "language" TEXT NOT NULL DEFAULT 'et',
    "readingHistoryEnabled" BOOLEAN NOT NULL DEFAULT true,
    "digestEmailEnabled" BOOLEAN NOT NULL DEFAULT false,
    "energy" JSONB,
    "document" JSONB,
    "revision" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "Preferences_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Preferences_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Preferences" ("cityId", "digestEmailEnabled", "energy", "language", "layout", "readingHistoryEnabled", "sources", "topics", "userId", "watchlist") SELECT "cityId", "digestEmailEnabled", "energy", "language", "layout", "readingHistoryEnabled", "sources", "topics", "userId", "watchlist" FROM "Preferences";
DROP TABLE "Preferences";
ALTER TABLE "new_Preferences" RENAME TO "Preferences";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "GuestSession_expiresAt_idx" ON "GuestSession"("expiresAt");

-- CreateIndex
CREATE INDEX "AccountToken_userId_kind_idx" ON "AccountToken"("userId", "kind");

-- CreateIndex
CREATE INDEX "AccountToken_expiresAt_idx" ON "AccountToken"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "Device_serialHash_key" ON "Device"("serialHash");

-- CreateIndex
CREATE UNIQUE INDEX "Device_tokenHash_key" ON "Device"("tokenHash");

-- CreateIndex
CREATE INDEX "Device_ownerId_idx" ON "Device"("ownerId");

-- CreateIndex
CREATE INDEX "Device_lastSeenAt_id_idx" ON "Device"("lastSeenAt", "id");

-- CreateIndex
CREATE INDEX "PairingCode_deviceId_idx" ON "PairingCode"("deviceId");

-- CreateIndex
CREATE INDEX "DevicePlan_deviceId_generation_cacheKey_expiresAt_idx" ON "DevicePlan"("deviceId", "generation", "cacheKey", "expiresAt");

-- CreateIndex
CREATE INDEX "DeviceAction_deviceId_generation_expiresAt_idx" ON "DeviceAction"("deviceId", "generation", "expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "DeviceRelease_version_channel_key" ON "DeviceRelease"("version", "channel");

-- CreateIndex
CREATE INDEX "DeviceEngagement_deviceId_generation_occurredAt_idx" ON "DeviceEngagement"("deviceId", "generation", "occurredAt");

-- CreateIndex
CREATE INDEX "ShortLink_deviceId_generation_idx" ON "ShortLink"("deviceId", "generation");

-- CreateIndex
CREATE INDEX "StreamMessage_recipientDeviceId_deviceGeneration_id_idx" ON "StreamMessage"("recipientDeviceId", "deviceGeneration", "id");

-- Existing accounts have already used the application; never force onboarding again.
UPDATE "User" SET "onboardingStatus"='completed', "onboardingCompletedAt"="createdAt";

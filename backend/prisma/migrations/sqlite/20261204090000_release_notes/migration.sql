-- CreateTable
CREATE TABLE "Release" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "version" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "title" JSONB NOT NULL,
    "notes" JSONB NOT NULL,
    "publishedAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ReleaseAcknowledgement" (
    "releaseId" TEXT NOT NULL,
    "deviceId" TEXT NOT NULL,
    "generation" INTEGER NOT NULL,
    "seenAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY ("releaseId", "deviceId", "generation"),
    CONSTRAINT "ReleaseAcknowledgement_releaseId_fkey" FOREIGN KEY ("releaseId") REFERENCES "Release" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ReleaseAcknowledgement_deviceId_fkey" FOREIGN KEY ("deviceId") REFERENCES "Device" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "Release_origin_channel_publishedAt_id_idx" ON "Release"("origin", "channel", "publishedAt", "id");

-- CreateIndex
CREATE UNIQUE INDEX "Release_origin_version_channel_key" ON "Release"("origin", "version", "channel");

-- CreateIndex
CREATE INDEX "ReleaseAcknowledgement_deviceId_generation_idx" ON "ReleaseAcknowledgement"("deviceId", "generation");

-- CreateIndex
CREATE INDEX "ReleaseAcknowledgement_seenAt_idx" ON "ReleaseAcknowledgement"("seenAt");


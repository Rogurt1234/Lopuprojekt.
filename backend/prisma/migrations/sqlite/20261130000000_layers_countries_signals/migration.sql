-- CreateTable
CREATE TABLE "GeoEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "layer" TEXT NOT NULL,
    "externalId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "geometry" JSONB NOT NULL,
    "properties" JSONB NOT NULL,
    "severity" INTEGER NOT NULL,
    "startedAt" DATETIME NOT NULL,
    "endedAt" DATETIME,
    "updatedAt" DATETIME NOT NULL,
    "fetchedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" DATETIME,
    "source" TEXT NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "lat" REAL NOT NULL,
    "lon" REAL NOT NULL,
    "minLat" REAL NOT NULL,
    "maxLat" REAL NOT NULL,
    "minLon" REAL NOT NULL,
    "maxLon" REAL NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real'
);

-- CreateTable
CREATE TABLE "GeoEventCountry" (
    "eventId" TEXT NOT NULL,
    "iso2" TEXT NOT NULL,

    PRIMARY KEY ("eventId", "iso2"),
    CONSTRAINT "GeoEventCountry_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "GeoEvent" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "GeoEventCountry_iso2_fkey" FOREIGN KEY ("iso2") REFERENCES "GazetteerCountry" ("iso2") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "DataSourceState" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "attribution" TEXT NOT NULL,
    "licenseUrl" TEXT NOT NULL,
    "configured" BOOLEAN NOT NULL DEFAULT true,
    "available" BOOLEAN NOT NULL DEFAULT false,
    "lastAttemptAt" DATETIME,
    "lastSuccessAt" DATETIME,
    "lastError" TEXT,
    "nextRequestAt" DATETIME,
    "requestDay" TEXT,
    "requestCount" INTEGER NOT NULL DEFAULT 0,
    "stats" JSONB
);

-- CreateTable
CREATE TABLE "GdeltReport" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "iso2" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "rootCode" TEXT NOT NULL,
    "sourceUrl" TEXT NOT NULL,
    "observedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "AisVessel" (
    "mmsi" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT,
    "shipType" INTEGER,
    "lat" REAL,
    "lon" REAL,
    "speedKnots" REAL,
    "course" REAL,
    "positionAt" DATETIME,
    "updatedAt" DATETIME NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real'
);

-- CreateTable
CREATE TABLE "ShipPresence" (
    "mmsi" TEXT NOT NULL,
    "hour" DATETIME NOT NULL,
    "shipType" INTEGER,
    "lastSeenAt" DATETIME NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real',

    PRIMARY KEY ("mmsi", "hour")
);

-- CreateTable
CREATE TABLE "AlertRule" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "params" JSONB NOT NULL,
    "minSeverity" INTEGER NOT NULL DEFAULT 50,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "lastEvaluatedAt" DATETIME,
    CONSTRAINT "AlertRule_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AlertRuleMatch" (
    "ruleId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL,
    "severity" INTEGER NOT NULL,
    "lastNotifiedAt" DATETIME,

    PRIMARY KEY ("ruleId", "key"),
    CONSTRAINT "AlertRuleMatch_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "AlertRule" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_StreamMessage" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "type" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "symbol" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "recipientUserId" TEXT,
    CONSTRAINT "StreamMessage_recipientUserId_fkey" FOREIGN KEY ("recipientUserId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_StreamMessage" ("createdAt", "id", "origin", "payload", "symbol", "type") SELECT "createdAt", "id", "origin", "payload", "symbol", "type" FROM "StreamMessage";
DROP TABLE "StreamMessage";
ALTER TABLE "new_StreamMessage" RENAME TO "StreamMessage";
CREATE INDEX "StreamMessage_recipientUserId_id_idx" ON "StreamMessage"("recipientUserId", "id");
CREATE INDEX "StreamMessage_createdAt_idx" ON "StreamMessage"("createdAt");
CREATE INDEX "StreamMessage_symbol_id_idx" ON "StreamMessage"("symbol", "id");
CREATE TABLE "new_Notification" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "alertId" TEXT,
    "type" TEXT NOT NULL DEFAULT 'electricity',
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "deliveryDate" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "readAt" DATETIME,
    "ruleId" TEXT,
    "severity" INTEGER,
    "data" JSONB,
    CONSTRAINT "Notification_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "AlertRule" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Notification_alertId_fkey" FOREIGN KEY ("alertId") REFERENCES "PriceAlert" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Notification" ("alertId", "body", "createdAt", "deliveryDate", "id", "readAt", "title", "type", "userId") SELECT "alertId", "body", "createdAt", "deliveryDate", "id", "readAt", "title", "type", "userId" FROM "Notification";
DROP TABLE "Notification";
ALTER TABLE "new_Notification" RENAME TO "Notification";
CREATE INDEX "Notification_userId_createdAt_idx" ON "Notification"("userId", "createdAt");
CREATE UNIQUE INDEX "Notification_alertId_deliveryDate_key" ON "Notification"("alertId", "deliveryDate");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "GeoEvent_layer_startedAt_idx" ON "GeoEvent"("layer", "startedAt");

-- CreateIndex
CREATE INDEX "GeoEvent_layer_lat_lon_idx" ON "GeoEvent"("layer", "lat", "lon");

-- CreateIndex
CREATE INDEX "GeoEvent_layer_minLon_maxLon_minLat_maxLat_idx" ON "GeoEvent"("layer", "minLon", "maxLon", "minLat", "maxLat");

-- CreateIndex
CREATE INDEX "GeoEvent_expiresAt_idx" ON "GeoEvent"("expiresAt");

-- CreateIndex
CREATE UNIQUE INDEX "GeoEvent_layer_externalId_key" ON "GeoEvent"("layer", "externalId");

-- CreateIndex
CREATE INDEX "GeoEventCountry_iso2_eventId_idx" ON "GeoEventCountry"("iso2", "eventId");

-- CreateIndex
CREATE INDEX "GdeltReport_day_iso2_idx" ON "GdeltReport"("day", "iso2");

-- CreateIndex
CREATE INDEX "AisVessel_positionAt_idx" ON "AisVessel"("positionAt");

-- CreateIndex
CREATE INDEX "ShipPresence_lastSeenAt_idx" ON "ShipPresence"("lastSeenAt");

-- CreateIndex
CREATE INDEX "AlertRule_userId_createdAt_idx" ON "AlertRule"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "AlertRule_enabled_idx" ON "AlertRule"("enabled");

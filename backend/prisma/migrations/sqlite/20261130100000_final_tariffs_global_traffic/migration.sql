-- AlterTable
ALTER TABLE "Preferences" ADD COLUMN "energy" JSONB;

-- AlterTable
ALTER TABLE "AisVessel" ADD COLUMN "flag" TEXT;
ALTER TABLE "AisVessel" ADD COLUMN "heading" REAL;

-- CreateTable
CREATE TABLE "TariffComponent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "nameEt" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "unit" TEXT NOT NULL,
    "valueExVat" REAL NOT NULL,
    "validFrom" DATETIME NOT NULL,
    "validTo" DATETIME,
    "sourceUrl" TEXT NOT NULL,
    "verifiedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "NetworkTariff" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "operator" TEXT NOT NULL,
    "operatorName" TEXT NOT NULL,
    "package" TEXT NOT NULL,
    "packageName" TEXT NOT NULL,
    "dayRate" REAL NOT NULL,
    "nightRate" REAL NOT NULL,
    "peakRate" REAL,
    "weekendPeakRate" REAL,
    "monthlyFee" JSONB NOT NULL,
    "rules" JSONB NOT NULL,
    "validFrom" DATETIME NOT NULL,
    "validTo" DATETIME,
    "sourceUrl" TEXT NOT NULL,
    "approvedSourceUrl" TEXT NOT NULL,
    "verifiedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Chokepoint" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nameEt" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "geometry" JSONB NOT NULL,
    "sourceUrl" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "ChokepointObservation" (
    "chokepointId" TEXT NOT NULL,
    "hour" DATETIME NOT NULL,
    "vesselCount" INTEGER NOT NULL,
    "observedAt" DATETIME NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real',

    PRIMARY KEY ("chokepointId", "hour"),
    CONSTRAINT "ChokepointObservation_chokepointId_fkey" FOREIGN KEY ("chokepointId") REFERENCES "Chokepoint" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "TariffComponent_code_validFrom_validTo_idx" ON "TariffComponent"("code", "validFrom", "validTo");

-- CreateIndex
CREATE UNIQUE INDEX "TariffComponent_code_validFrom_key" ON "TariffComponent"("code", "validFrom");

-- CreateIndex
CREATE INDEX "NetworkTariff_operator_package_validFrom_validTo_idx" ON "NetworkTariff"("operator", "package", "validFrom", "validTo");

-- CreateIndex
CREATE UNIQUE INDEX "NetworkTariff_operator_package_validFrom_key" ON "NetworkTariff"("operator", "package", "validFrom");

-- CreateIndex
CREATE INDEX "ChokepointObservation_hour_idx" ON "ChokepointObservation"("hour");

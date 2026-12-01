ALTER TABLE "AutomationRule" ADD COLUMN "taskStartedAt" DATETIME;
ALTER TABLE "AutomationRule" ADD COLUMN "taskCompletedMinutes" REAL NOT NULL DEFAULT 0;
ALTER TABLE "AutomationEnergyDay" ADD COLUMN "unbaselinedKwh" REAL NOT NULL DEFAULT 0;

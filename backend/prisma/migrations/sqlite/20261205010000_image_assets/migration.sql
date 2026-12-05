CREATE TABLE "ImageAsset" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ownerId" TEXT NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "label" TEXT NOT NULL DEFAULT '',
    "sharedWithDevices" BOOLEAN NOT NULL DEFAULT false,
    "width" INTEGER NOT NULL,
    "height" INTEGER NOT NULL,
    "bytes" INTEGER NOT NULL,
    "contentType" TEXT NOT NULL DEFAULT 'image/webp',
    "blurhash" TEXT NOT NULL,
    "sha256" TEXT NOT NULL,
    "encryptedBytes" BLOB NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ImageAsset_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "ImageAsset_ownerId_createdAt_id_idx" ON "ImageAsset"("ownerId", "createdAt", "id");
CREATE INDEX "ImageAsset_ownerId_sharedWithDevices_createdAt_id_idx" ON "ImageAsset"("ownerId", "sharedWithDevices", "createdAt", "id");

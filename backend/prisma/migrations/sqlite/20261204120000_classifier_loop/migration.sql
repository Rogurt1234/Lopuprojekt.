-- CreateTable
CREATE TABLE "ClassifierModel" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "version" TEXT NOT NULL,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "kind" TEXT NOT NULL,
    "baselineVersion" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "expectedExamples" INTEGER NOT NULL,
    "metrics" JSONB NOT NULL,
    "corpusHash" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ClassifierHead" (
    "origin" TEXT NOT NULL DEFAULT 'real',
    "kind" TEXT NOT NULL,
    "modelId" TEXT,
    "revision" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" DATETIME NOT NULL,

    PRIMARY KEY ("origin", "kind"),
    CONSTRAINT "ClassifierHead_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "ClassifierModel" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ClassifierModelExample" (
    "modelId" TEXT NOT NULL,
    "exampleId" TEXT NOT NULL,
    "contentHash" TEXT NOT NULL,

    PRIMARY KEY ("modelId", "exampleId"),
    CONSTRAINT "ClassifierModelExample_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "ClassifierModel" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ClassifierModelExample_exampleId_fkey" FOREIGN KEY ("exampleId") REFERENCES "ClassifierExample" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ClassifierEvaluation" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "origin" TEXT NOT NULL DEFAULT 'real',
    "kind" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "decision" TEXT NOT NULL,
    "modelId" TEXT,
    "metrics" JSONB NOT NULL,
    "corpusHash" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ClassifierEvaluation_modelId_fkey" FOREIGN KEY ("modelId") REFERENCES "ClassifierModel" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ArticleClassification" (
    "articleId" TEXT NOT NULL PRIMARY KEY,
    "categoryModelId" TEXT,
    "locationModelId" TEXT,
    "baselineCategory" TEXT NOT NULL,
    "baselineCountry" TEXT,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "ArticleClassification_articleId_fkey" FOREIGN KEY ("articleId") REFERENCES "Article" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ArticleClassification_categoryModelId_fkey" FOREIGN KEY ("categoryModelId") REFERENCES "ClassifierModel" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "ArticleClassification_locationModelId_fkey" FOREIGN KEY ("locationModelId") REFERENCES "ClassifierModel" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "ClassifierModel_version_key" ON "ClassifierModel"("version");

-- CreateIndex
CREATE INDEX "ClassifierModel_origin_kind_createdAt_idx" ON "ClassifierModel"("origin", "kind", "createdAt");

-- CreateIndex
CREATE INDEX "ClassifierModelExample_exampleId_idx" ON "ClassifierModelExample"("exampleId");

-- CreateIndex
CREATE INDEX "ClassifierEvaluation_origin_kind_createdAt_id_idx" ON "ClassifierEvaluation"("origin", "kind", "createdAt", "id");

-- CreateIndex
CREATE INDEX "ArticleClassification_categoryModelId_idx" ON "ArticleClassification"("categoryModelId");

-- CreateIndex
CREATE INDEX "ArticleClassification_locationModelId_idx" ON "ArticleClassification"("locationModelId");



CREATE TABLE "product" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(255) NOT NULL,
  "description" TEXT,
  "brand" VARCHAR(100),
  "price" NUMERIC(12,2),
  "category" VARCHAR(100),
  "releaseDate" DATE,
  "stockQuantity" INTEGER,
  "productAvailable" BOOLEAN,
  "imageName" VARCHAR(255),
  "imageType" VARCHAR(100),
  "imageData" BYTEA
);

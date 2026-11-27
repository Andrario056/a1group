-- AlterTable
ALTER TABLE "quotes"."QuoteRequest" ADD COLUMN     "building" TEXT,
ADD COLUMN     "units" INTEGER,
ALTER COLUMN "estimate" DROP NOT NULL;

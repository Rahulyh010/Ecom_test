-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('User', 'Admin', 'Super_Admin', 'Seller');

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "role" "public"."Role" NOT NULL DEFAULT 'User';

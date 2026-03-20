-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN');

-- AlterTable
ALTER TABLE "User"
ADD COLUMN "role" "Role" NOT NULL DEFAULT 'USER';

-- SeedAdmin
INSERT INTO "User" ("id", "email", "name", "passwordHash", "role", "createdAt", "updatedAt")
VALUES (
  'admin_root',
  'admin@dotaboost.local',
  'Администратор',
  '594f0cd4b06ff43f82a5b80a3392600d:39e8c3191d03e23f27cbcfb0ae9f71dc971e049fc2796fecb46d26402e3c6dc15a4bb4654cd53c0cc8d5d401646373fe31f3d8cce85668d58782349e8c39c42a',
  'ADMIN',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
)
ON CONFLICT ("email") DO UPDATE
SET "role" = 'ADMIN',
    "updatedAt" = CURRENT_TIMESTAMP;

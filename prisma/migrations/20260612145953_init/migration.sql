-- CreateTable
CREATE TABLE "acoes" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "valor" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "acoes_pkey" PRIMARY KEY ("id")
);

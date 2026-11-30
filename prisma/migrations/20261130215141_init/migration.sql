-- CreateTable
CREATE TABLE `Filme` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `titulo` VARCHAR(150) NOT NULL,
    `ano` SMALLINT NOT NULL,
    `sinopse` TEXT NOT NULL,
    `duracaoMin` SMALLINT NOT NULL,
    `classificacao` VARCHAR(10) NOT NULL,
    `genero` VARCHAR(40) NOT NULL,
    `diretor` VARCHAR(120) NOT NULL,
    `posterUrl` VARCHAR(300) NOT NULL,
    `bannerUrl` VARCHAR(300) NULL,
    `destaque` BOOLEAN NOT NULL DEFAULT false,

    UNIQUE INDEX `Filme_titulo_key`(`titulo`),
    INDEX `Filme_genero_idx`(`genero`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Artista` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(120) NOT NULL,

    UNIQUE INDEX `Artista_nome_key`(`nome`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_ElencoFilmes` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_ElencoFilmes_AB_unique`(`A`, `B`),
    INDEX `_ElencoFilmes_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `_ElencoFilmes` ADD CONSTRAINT `_ElencoFilmes_A_fkey` FOREIGN KEY (`A`) REFERENCES `Artista`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_ElencoFilmes` ADD CONSTRAINT `_ElencoFilmes_B_fkey` FOREIGN KEY (`B`) REFERENCES `Filme`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

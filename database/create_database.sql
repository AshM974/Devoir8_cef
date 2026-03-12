CREATE TABLE liste_artisan (
  id INT PRIMARY KEY AUTO_INCREMENT,
  Nom VARCHAR(255),
  `Spécialité` VARCHAR(255),
  Note DECIMAL(2,1),
  Ville VARCHAR(255),
  `A Propos` TEXT,
  Email VARCHAR(255),
  `Site Web` VARCHAR(255),
  `Catégorie` VARCHAR(100),
  Top BOOLEAN
);
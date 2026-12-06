CREATE DATABASE IF NOT EXISTS tienda_celulares;
USE tienda_celulares;

DROP TABLE IF EXISTS celulares;

CREATE TABLE celulares (
  id INT AUTO_INCREMENT PRIMARY KEY,
  marca VARCHAR(50) NOT NULL,
  modelo VARCHAR(80) NOT NULL,
  color VARCHAR(30) NOT NULL,
  almacenamiento INT NOT NULL,
  precio DECIMAL(10, 2) NOT NULL,
  estado ENUM('disponible', 'vendido') NOT NULL DEFAULT 'disponible'
);

INSERT INTO celulares (marca, modelo, color, almacenamiento, precio, estado) VALUES
('Samsung', 'Galaxy A55', 'Negro', 128, 7999.00, 'disponible'),
('Apple', 'iPhone 15', 'Azul', 128, 15999.00, 'disponible'),
('Xiaomi', 'Redmi Note 13', 'Verde', 256, 4999.00, 'disponible'),
('Motorola', 'Moto G84', 'Rosa', 256, 4599.00, 'vendido'),
('Huawei', 'Nova 12', 'Blanco', 256, 6499.00, 'disponible'),
('OPPO', 'Reno 11', 'Gris', 256, 8999.00, 'vendido');

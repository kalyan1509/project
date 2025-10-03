-- V2__seed_products.sql
INSERT INTO product (
  name,
  description,
  brand,
  price,
  category,
  release_date,
  stock_quantity,
  product_available,
  image_name,
  image_type,
  image_data
) VALUES
('Smartphone', 'Latest 5G smartphone with AMOLED display', 'Samsung', 699.99, 'Electronics', '2025-07-15 00:00:00', 50, true, NULL, NULL, NULL),
('Laptop', 'Lightweight laptop with Intel i7 and 16GB RAM', 'Dell', 1199.49, 'Electronics', '2025-06-10 00:00:00', 30, true, NULL, NULL, NULL),
('Bluetooth Headphones', 'Noise-cancelling over-ear headphones', 'Sony', 249.95, 'Electronics', '2025-05-01 00:00:00', 100, true, NULL, NULL, NULL),
('Smartwatch', 'Fitness tracking smartwatch with AMOLED display', 'Apple', 399.00, 'Electronics', '2025-08-20 00:00:00', 75, true, NULL, NULL, NULL),
('4K TV', '55-inch Ultra HD Smart LED TV with HDR support', 'LG', 899.99, 'Electronics', '2025-04-12 00:00:00', 20, true, NULL, NULL, NULL);

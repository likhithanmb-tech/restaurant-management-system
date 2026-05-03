-- ============================================
-- RESTAURANT MANAGEMENT SYSTEM - DATABASE
-- ============================================

CREATE DATABASE IF NOT EXISTS restaurant_db;
USE restaurant_db;

-- STAFF TABLE
CREATE TABLE IF NOT EXISTS staff (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  role ENUM('Manager', 'Waiter', 'Chef', 'Cashier', 'Host') NOT NULL,
  phone VARCHAR(15),
  email VARCHAR(100) UNIQUE,
  salary DECIMAL(10,2),
  shift ENUM('Morning', 'Evening', 'Night'),
  hire_date DATE DEFAULT (CURRENT_DATE),
  status ENUM('Active', 'Inactive') DEFAULT 'Active'
);

-- MENU TABLE
CREATE TABLE IF NOT EXISTS menu (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category ENUM('Starter', 'Main Course', 'Dessert', 'Beverage', 'Special') NOT NULL,
  price DECIMAL(8,2) NOT NULL,
  description TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABLES TABLE (restaurant seating)
CREATE TABLE IF NOT EXISTS tables (
  id INT AUTO_INCREMENT PRIMARY KEY,
  table_number INT UNIQUE NOT NULL,
  capacity INT NOT NULL,
  status ENUM('Available', 'Occupied', 'Reserved') DEFAULT 'Available',
  location ENUM('Indoor', 'Outdoor', 'Private') DEFAULT 'Indoor'
);

-- RESERVATIONS TABLE
CREATE TABLE IF NOT EXISTS reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  phone VARCHAR(15) NOT NULL,
  email VARCHAR(100),
  table_id INT,
  guests INT NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  status ENUM('Confirmed', 'Pending', 'Cancelled') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (table_id) REFERENCES tables(id) ON DELETE SET NULL
);

-- ORDERS TABLE
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  table_id INT,
  staff_id INT,
  status ENUM('Pending', 'Preparing', 'Served', 'Completed', 'Cancelled') DEFAULT 'Pending',
  total_amount DECIMAL(10,2) DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (table_id) REFERENCES tables(id) ON DELETE SET NULL,
  FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE SET NULL
);

-- ORDER ITEMS TABLE
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  menu_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(8,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (menu_id) REFERENCES menu(id) ON DELETE CASCADE
);

-- BILLING TABLE
CREATE TABLE IF NOT EXISTS billing (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  tax DECIMAL(10,2) DEFAULT 0,
  discount DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2) NOT NULL,
  payment_method ENUM('Cash', 'Card', 'UPI', 'Online') DEFAULT 'Cash',
  payment_status ENUM('Paid', 'Pending', 'Refunded') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- ============================================
-- SAMPLE DATA
-- ============================================

INSERT INTO staff (name, role, phone, email, salary, shift) VALUES
('Rajesh Kumar', 'Manager', '9876543210', 'rajesh@restaurant.com', 55000, 'Morning'),
('Priya Sharma', 'Chef', '9876543211', 'priya@restaurant.com', 40000, 'Morning'),
('Amit Patel', 'Waiter', '9876543212', 'amit@restaurant.com', 22000, 'Evening'),
('Sunita Rao', 'Cashier', '9876543213', 'sunita@restaurant.com', 25000, 'Morning'),
('Vikram Singh', 'Host', '9876543214', 'vikram@restaurant.com', 20000, 'Evening');

INSERT INTO menu (name, category, price, description) VALUES
('Paneer Tikka', 'Starter', 220, 'Grilled cottage cheese with spices'),
('Veg Spring Roll', 'Starter', 180, 'Crispy rolls with vegetable filling'),
('Butter Chicken', 'Main Course', 320, 'Creamy tomato based chicken curry'),
('Dal Makhani', 'Main Course', 260, 'Slow cooked black lentils'),
('Biryani', 'Main Course', 350, 'Aromatic basmati rice with spices'),
('Gulab Jamun', 'Dessert', 120, 'Soft milk dumplings in sugar syrup'),
('Mango Lassi', 'Beverage', 90, 'Fresh mango yogurt drink'),
('Masala Chai', 'Beverage', 60, 'Spiced Indian tea'),
('Chefs Special Pasta', 'Special', 280, 'Todays special fusion pasta');

INSERT INTO tables (table_number, capacity, status, location) VALUES
(1, 2, 'Available', 'Indoor'), (2, 4, 'Available', 'Indoor'),
(3, 4, 'Occupied', 'Indoor'), (4, 6, 'Available', 'Outdoor'),
(5, 6, 'Reserved', 'Outdoor'), (6, 8, 'Available', 'Private'),
(7, 2, 'Available', 'Indoor'), (8, 4, 'Available', 'Indoor');

INSERT INTO reservations (customer_name, phone, email, table_id, guests, reservation_date, reservation_time, status) VALUES
('Ananya Mehta', '9811223344', 'ananya@gmail.com', 2, 3, CURDATE(), '19:00:00', 'Confirmed'),
('Rohan Gupta', '9822334455', 'rohan@gmail.com', 5, 5, CURDATE(), '20:30:00', 'Confirmed'),
('Deepika Nair', '9833445566', NULL, 6, 7, DATE_ADD(CURDATE(), INTERVAL 1 DAY), '18:00:00', 'Pending');

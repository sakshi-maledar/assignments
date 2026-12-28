CREATE DATABASE IF NOT EXISTS course_management;
USE course_management;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  designation VARCHAR(100),
  role VARCHAR(50) NOT NULL DEFAULT 'student',
  status ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_name VARCHAR(150) NOT NULL,
  description TEXT,
  start_date DATE,
  end_date DATE,
  total_planned_hours DECIMAL(8,2) NOT NULL DEFAULT 0,
  status ENUM('active', 'inactive', 'completed') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS modules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  module_name VARCHAR(150) NOT NULL,
  description TEXT,
  planned_hours DECIMAL(8,2) NOT NULL DEFAULT 0,
  status ENUM('active', 'inactive', 'completed') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_modules_courses FOREIGN KEY (course_id)
    REFERENCES courses(id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- Optional sample data (run after creating the tables)
INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours)
VALUES ('Web Development', 'HTML, CSS, JavaScript and backend basics', '2027-01-01', '2027-03-31', 60)
ON DUPLICATE KEY UPDATE course_name = VALUES(course_name);

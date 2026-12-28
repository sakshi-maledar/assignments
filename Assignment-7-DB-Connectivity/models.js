const bcrypt = require('bcryptjs');
const { pool } = require('./db');

// ---------------- USERS MANAGEMENT ----------------
async function getAllUsers() {
  const [rows] = await pool.execute(
    'SELECT id, name, email, phone, designation, role, status, created_at FROM users ORDER BY id'
  );
  return rows;
}

async function getUserById(userId) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, phone, designation, role, status, created_at FROM users WHERE id = ?', [userId]
  );
  return rows[0] || null;
}

async function getUserByEmail(email) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, phone, designation, role, status, created_at FROM users WHERE email = ?', [email]
  );
  return rows[0] || null;
}

async function createUser(name, email, password, phone, designation, role) {
  const hashedPassword = await bcrypt.hash(password, 10);
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)',
    [name, email, hashedPassword, phone, designation, role]
  );
  return result.insertId;
}

async function updateUser(userId, name, phone, designation) {
  const [result] = await pool.execute(
    'UPDATE users SET name = ?, phone = ?, designation = ? WHERE id = ?',
    [name, phone, designation, userId]
  );
  return result.affectedRows;
}

async function updateUserStatus(userId, status) {
  const [result] = await pool.execute(
    'UPDATE users SET status = ? WHERE id = ?', [status, userId]
  );
  return result.affectedRows;
}

async function deleteUser(userId) {
  const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [userId]);
  return result.affectedRows;
}

// ---------------- COURSES MANAGEMENT ----------------
async function getAllCourses() {
  const [rows] = await pool.execute('SELECT * FROM courses ORDER BY id');
  return rows;
}

async function getCourseById(courseId) {
  const [rows] = await pool.execute('SELECT * FROM courses WHERE id = ?', [courseId]);
  return rows[0] || null;
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
  const [result] = await pool.execute(
    `INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours)
     VALUES (?, ?, ?, ?, ?)`,
    [courseName, description, startDate || null, endDate || null, totalPlannedHours]
  );
  return result.insertId;
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
  const [result] = await pool.execute(
    `UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?,
     total_planned_hours = ? WHERE id = ?`,
    [courseName, description, startDate || null, endDate || null, totalPlannedHours, courseId]
  );
  return result.affectedRows;
}

async function updateCourseStatus(courseId, status) {
  const [result] = await pool.execute('UPDATE courses SET status = ? WHERE id = ?', [status, courseId]);
  return result.affectedRows;
}

async function deleteCourse(courseId) {
  const [result] = await pool.execute('DELETE FROM courses WHERE id = ?', [courseId]);
  return result.affectedRows;
}

async function getCoursesByStatus(status) {
  const [rows] = await pool.execute('SELECT * FROM courses WHERE status = ? ORDER BY id', [status]);
  return rows;
}

// ---------------- MODULES MANAGEMENT ----------------
async function getAllModules() {
  const [rows] = await pool.execute('SELECT * FROM modules ORDER BY id');
  return rows;
}

async function getModuleById(moduleId) {
  const [rows] = await pool.execute('SELECT * FROM modules WHERE id = ?', [moduleId]);
  return rows[0] || null;
}

async function getModulesByCourse(courseId) {
  const [rows] = await pool.execute('SELECT * FROM modules WHERE course_id = ? ORDER BY id', [courseId]);
  return rows;
}

async function createModule(courseId, moduleName, description, plannedHours) {
  const [result] = await pool.execute(
    'INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)',
    [courseId, moduleName, description, plannedHours]
  );
  return result.insertId;
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
  const [result] = await pool.execute(
    'UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE id = ?',
    [moduleName, description, plannedHours, moduleId]
  );
  return result.affectedRows;
}

async function updateModuleStatus(moduleId, status) {
  const [result] = await pool.execute('UPDATE modules SET status = ? WHERE id = ?', [status, moduleId]);
  return result.affectedRows;
}

async function deleteModule(moduleId) {
  const [result] = await pool.execute('DELETE FROM modules WHERE id = ?', [moduleId]);
  return result.affectedRows;
}

module.exports = {
  getAllUsers, getUserById, getUserByEmail, createUser, updateUser, updateUserStatus, deleteUser,
  getAllCourses, getCourseById, createCourse, updateCourse, updateCourseStatus, deleteCourse, getCoursesByStatus,
  getAllModules, getModuleById, getModulesByCourse, createModule, updateModule, updateModuleStatus, deleteModule
};

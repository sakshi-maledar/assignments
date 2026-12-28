require('dotenv').config();
const express = require('express');
const { testConnection } = require('./db');
const db = require('./models');

const app = express();
app.use(express.json());
const PORT = Number(process.env.PORT || 3000);

// Convert async route errors into a consistent JSON response.
const route = (handler) => async (req, res) => {
  try {
    await handler(req, res);
  } catch (error) {
    console.error(error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'A user with this email already exists.' });
    }
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ error: 'The selected course does not exist.' });
    }
    res.status(500).json({ error: 'Server or database error.' });
  }
};

app.get('/', (req, res) => res.json({ message: 'Course Management System API is running.' }));

// USERS endpoints
app.get('/api/users', route(async (req, res) => res.json(await db.getAllUsers())));
app.get('/api/users/email/:email', route(async (req, res) => {
  const user = await db.getUserByEmail(req.params.email);
  res.status(user ? 200 : 404).json(user || { message: 'User not found.' });
}));
app.get('/api/users/:id', route(async (req, res) => {
  const user = await db.getUserById(req.params.id);
  res.status(user ? 200 : 404).json(user || { message: 'User not found.' });
}));
app.post('/api/users', route(async (req, res) => {
  const { name, email, password, phone, designation, role } = req.body;
  if (!name || !email || !password || !role) return res.status(400).json({ error: 'name, email, password and role are required.' });
  const id = await db.createUser(name, email, password, phone, designation, role);
  res.status(201).json({ message: 'User created.', userId: id });
}));
app.put('/api/users/:id', route(async (req, res) => {
  const { name, phone, designation } = req.body;
  const affectedRows = await db.updateUser(req.params.id, name, phone, designation);
  res.json({ message: 'User update completed.', affectedRows });
}));
app.patch('/api/users/:id/status', route(async (req, res) => {
  const { status } = req.body;
  if (!['active', 'inactive'].includes(status)) return res.status(400).json({ error: 'Status must be active or inactive.' });
  const affectedRows = await db.updateUserStatus(req.params.id, status);
  res.json({ message: 'User status update completed.', affectedRows });
}));
app.delete('/api/users/:id', route(async (req, res) => {
  const affectedRows = await db.deleteUser(req.params.id);
  res.json({ message: 'User delete completed.', affectedRows });
}));

// COURSES endpoints
app.get('/api/courses', route(async (req, res) => res.json(await db.getAllCourses())));
app.get('/api/courses/status/:status', route(async (req, res) => res.json(await db.getCoursesByStatus(req.params.status))));
app.get('/api/courses/:id', route(async (req, res) => {
  const course = await db.getCourseById(req.params.id);
  res.status(course ? 200 : 404).json(course || { message: 'Course not found.' });
}));
app.post('/api/courses', route(async (req, res) => {
  const { courseName, description, startDate, endDate, totalPlannedHours } = req.body;
  if (!courseName || totalPlannedHours === undefined) return res.status(400).json({ error: 'courseName and totalPlannedHours are required.' });
  const id = await db.createCourse(courseName, description, startDate, endDate, totalPlannedHours);
  res.status(201).json({ message: 'Course created.', courseId: id });
}));
app.put('/api/courses/:id', route(async (req, res) => {
  const { courseName, description, startDate, endDate, totalPlannedHours } = req.body;
  const affectedRows = await db.updateCourse(req.params.id, courseName, description, startDate, endDate, totalPlannedHours);
  res.json({ message: 'Course update completed.', affectedRows });
}));
app.patch('/api/courses/:id/status', route(async (req, res) => {
  const { status } = req.body;
  if (!['active', 'inactive', 'completed'].includes(status)) return res.status(400).json({ error: 'Status must be active, inactive or completed.' });
  const affectedRows = await db.updateCourseStatus(req.params.id, status);
  res.json({ message: 'Course status update completed.', affectedRows });
}));
app.delete('/api/courses/:id', route(async (req, res) => {
  const affectedRows = await db.deleteCourse(req.params.id);
  res.json({ message: 'Course delete completed.', affectedRows });
}));

// MODULES endpoints
app.get('/api/modules', route(async (req, res) => res.json(await db.getAllModules())));
app.get('/api/modules/course/:courseId', route(async (req, res) => res.json(await db.getModulesByCourse(req.params.courseId))));
app.get('/api/modules/:id', route(async (req, res) => {
  const module = await db.getModuleById(req.params.id);
  res.status(module ? 200 : 404).json(module || { message: 'Module not found.' });
}));
app.post('/api/modules', route(async (req, res) => {
  const { courseId, moduleName, description, plannedHours } = req.body;
  if (!courseId || !moduleName || plannedHours === undefined) return res.status(400).json({ error: 'courseId, moduleName and plannedHours are required.' });
  const id = await db.createModule(courseId, moduleName, description, plannedHours);
  res.status(201).json({ message: 'Module created.', moduleId: id });
}));
app.put('/api/modules/:id', route(async (req, res) => {
  const { moduleName, description, plannedHours } = req.body;
  const affectedRows = await db.updateModule(req.params.id, moduleName, description, plannedHours);
  res.json({ message: 'Module update completed.', affectedRows });
}));
app.patch('/api/modules/:id/status', route(async (req, res) => {
  const { status } = req.body;
  if (!['active', 'inactive', 'completed'].includes(status)) return res.status(400).json({ error: 'Status must be active, inactive or completed.' });
  const affectedRows = await db.updateModuleStatus(req.params.id, status);
  res.json({ message: 'Module status update completed.', affectedRows });
}));
app.delete('/api/modules/:id', route(async (req, res) => {
  const affectedRows = await db.deleteModule(req.params.id);
  res.json({ message: 'Module delete completed.', affectedRows });
}));

async function startServer() {
  try {
    await testConnection();
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  } catch (error) {
    console.error('Could not connect to MySQL. Check MySQL service and .env settings.', error.message);
    process.exit(1);
  }
}
startServer();

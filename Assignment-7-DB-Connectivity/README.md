# Assignment 7 – Course Management System (Database Connectivity)

This project implements the functions listed in Assignment-7-db-connectivity.pdf for the `users`, `courses`, and `modules` tables. It uses Node.js, Express, MySQL and the `mysql2` promise API.

## Database structure assumption

The assignment specifies function names, parameters and return values, but does not provide exact column definitions. This project therefore uses the following reasonable schema, defined in `schema.sql`:

- `users`: id, name, email, password, phone, designation, role, status, created_at
- `courses`: id, course_name, description, start_date, end_date, total_planned_hours, status, created_at
- `modules`: id, course_id, module_name, description, planned_hours, status, created_at

`modules.course_id` references `courses.id`. Deleting a course deletes its modules through `ON DELETE CASCADE`. User passwords are stored as bcrypt hashes, not plain text.

## Requirements

- Node.js 24.x (or a compatible recent LTS release)
- MySQL Server 8.4
- MySQL Workbench (recommended)
- Postman (recommended for testing API requests)

## Setup and execution

1. Start MySQL Server.
2. Open MySQL Workbench, connect to your local server, open `schema.sql`, and execute the whole script. It creates the `course_management` database and three tables.
3. Open this project folder in VS Code.
4. In the terminal run `npm install`.
5. Copy `.env.example` to a new file named `.env`.
6. Edit `.env` and enter your own MySQL password after `DB_PASSWORD=`. Keep the database name as `course_management` unless you changed it in the SQL script.
7. Start the API using `npm start`.
8. When the terminal says the MySQL connection succeeded and the server is running, open `http://localhost:3000` in a browser.
9. Use Postman to test the endpoints listed below.

## API endpoints

### Users

- `GET /api/users` – getAllUsers()
- `GET /api/users/1` – getUserById(userId)
- `GET /api/users/email/student@example.com` – getUserByEmail(email)
- `POST /api/users` – createUser(name, email, password, phone, designation, role)
- `PUT /api/users/1` – updateUser(userId, name, phone, designation)
- `PATCH /api/users/1/status` – updateUserStatus(userId, status)
- `DELETE /api/users/1` – deleteUser(userId)

Example POST body:
```json
{
  "name": "Aarav Patil",
  "email": "aarav@example.com",
  "password": "demoPassword123",
  "phone": "9876543210",
  "designation": "Student",
  "role": "student"
}
```

Example PUT body:
```json
{ "name": "Aarav P.", "phone": "9876500000", "designation": "Student" }
```

Example PATCH body:
```json
{ "status": "inactive" }
```

### Courses

- `GET /api/courses` – getAllCourses()
- `GET /api/courses/1` – getCourseById(courseId)
- `POST /api/courses` – createCourse(courseName, description, startDate, endDate, totalPlannedHours)
- `PUT /api/courses/1` – updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours)
- `PATCH /api/courses/1/status` – updateCourseStatus(courseId, status)
- `DELETE /api/courses/1` – deleteCourse(courseId)
- `GET /api/courses/status/active` – getCoursesByStatus(status)

Example POST body:
```json
{
  "courseName": "Python Programming",
  "description": "Python fundamentals and projects",
  "startDate": "2027-01-10",
  "endDate": "2027-03-10",
  "totalPlannedHours": 45
}
```

### Modules

- `GET /api/modules` – getAllModules()
- `GET /api/modules/1` – getModuleById(moduleId)
- `GET /api/modules/course/1` – getModulesByCourse(courseId)
- `POST /api/modules` – createModule(courseId, moduleName, description, plannedHours)
- `PUT /api/modules/1` – updateModule(moduleId, moduleName, description, plannedHours)
- `PATCH /api/modules/1/status` – updateModuleStatus(moduleId, status)
- `DELETE /api/modules/1` – deleteModule(moduleId)

Example POST body:
```json
{
  "courseId": 1,
  "moduleName": "JavaScript Basics",
  "description": "Variables, functions and DOM",
  "plannedHours": 12
}
```

For POST, PUT and PATCH requests select **Body → raw → JSON** in Postman and set the request method and URL as shown above. Replace sample IDs with IDs that exist in your database.

## Important concepts

- CRUD means Create, Read, Update and Delete.
- `pool.execute()` runs parameterized SQL queries. The `?` placeholders help prevent SQL injection.
- `insertId` is the newly generated primary key after an INSERT.
- `affectedRows` reports how many rows an UPDATE or DELETE changed.
- A SELECT query returns an array of rows. `rows[0] || null` returns one matching record or null.
- Express maps HTTP requests to the database functions.

## Troubleshooting

- `ECONNREFUSED`: start MySQL Server and verify `DB_HOST` and `DB_PORT`.
- `Access denied`: check `DB_USER` and `DB_PASSWORD` in `.env`.
- `Unknown database`: execute `schema.sql` in MySQL Workbench.
- `Cannot find module`: run `npm install` inside the Assignment 7 folder.
- Port already in use: change `PORT=3001` in `.env`, then restart.

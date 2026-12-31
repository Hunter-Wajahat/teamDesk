# TeamDesk Back-End

Express and MongoDB API for employee leave management.

## Quick links

- [Setup](#setup)
- [Routes](#routes)
- [Project files](#project-files)

## Setup

Requires Node.js, npm, and MongoDB.

1. Install dependencies: `npm install`
2. Add a `.env` file with `DB_URI`, `jwt_secret`, and `admin_protection_pass`.
3. Start the server: `npm start`

Server runs on port `3000`.

## Routes

| Method | Path | Access | Handler |
| --- | --- | --- | --- |
| `GET` | `/` | Public | Home |
| `POST` | `/auth/employee/sign_in` | Public | [employeeSignup.js](./controllers/employeeSignup.js) |
| `POST` | `/auth/admin/sign_in` | Public | [seniorSignup.js](./controllers/seniorSignup.js) |
| `POST` | `/auth/admin/login` | Public | [adminLogin.js](./controllers/adminLogin.js) |
| `GET` | `/employee/read` | Employee cookie | [employeeRoutes.js](./routers/employeeRoutes.js) |
| `POST` | `/employee/submit_leave` | Employee cookie | [postLeave.js](./controllers/postLeave.js) |
| `GET` | `/admin/read` | Admin cookie | [adminRoutes.js](./routers/adminRoutes.js) |
| `GET` | `/admin/leave_requests` | Admin cookie | [serveLeaves.js](./controllers/serveLeaves.js) |
| `GET` | `/admin/leave_request/:id` | Admin cookie | [specLeaveReq.js](./controllers/specLeaveReq.js) |

Auth routes set the `employee_auth` or `admin_auth` cookie. Employee and admin route groups are protected by their corresponding cookie middleware.

## Project files

| Location | Purpose |
| --- | --- |
| [server.js](./server.js) | App setup and route mounts |
| [routers/](./routers/) | Route definitions |
| [controllers/](./controllers/) | Request handlers |
| [middlewares/](./middlewares/) | Authentication checks |
| [model/](./model/) | Mongoose schemas |
| [modules/](./modules/) | JWT helpers |
| [connectDB.js](./connectDB.js) | MongoDB connection |
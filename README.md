# Notes API

REST API for a notes app. Each user registers, signs in and works only with their own notes.

Built step by step during the GoIT Full Stack course. Each step has its own branch, and this one contains the complete version.

## Features

- Registration, login, logout and session refresh with httpOnly cookies
- Private notes: create, read, update and delete
- Pagination, filter by tag and text search
- Password reset by email with a link that is valid for 15 minutes
- Avatar upload to Cloudinary
- Request validation, central error handling and logging

## Tech stack

- **Server:** Node.js, Express 5
- **Database:** MongoDB, Mongoose
- **Auth and security:** bcrypt, cookie sessions, JSON Web Token for password reset
- **Validation:** celebrate (Joi)
- **Files and email:** Multer, Cloudinary, Nodemailer, Handlebars
- **Logging:** Pino

## API

| Method | Path | Description | Auth |
| --- | --- | --- | --- |
| POST | `/auth/register` | Create an account | No |
| POST | `/auth/login` | Sign in | No |
| POST | `/auth/logout` | Sign out | No |
| POST | `/auth/refresh` | Refresh the session | Refresh cookie |
| POST | `/auth/request-reset-email` | Send a password reset email | No |
| POST | `/auth/reset-password` | Set a new password | Reset token |
| GET | `/notes` | List notes | Yes |
| GET | `/notes/:noteId` | Get one note | Yes |
| POST | `/notes` | Create a note | Yes |
| PATCH | `/notes/:noteId` | Update a note | Yes |
| DELETE | `/notes/:noteId` | Delete a note | Yes |
| PATCH | `/users/me/avatar` | Upload an avatar (form field `avatar`) | Yes |

Query parameters for `GET /notes`: `page`, `perPage` (5 to 20), `tag`, `search`.

## Run locally

1. Clone the repository and install the packages:

   ```bash
   git clone https://github.com/Oleksandr-Priadka/nodejs-hw.git
   cd nodejs-hw
   git checkout 05-mail-and-img
   npm install
   ```

2. Create a `.env` file:

   ```env
   PORT=3000
   MONGO_URL=
   JWT_SECRET=
   FRONTEND_DOMAIN=
   SMTP_HOST=
   SMTP_PORT=
   SMTP_USER=
   SMTP_PASSWORD=
   SMTP_FROM=
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=
   ```

3. Start the server:

   ```bash
   npm run dev
   ```

## Branches

| Branch | Step |
| --- | --- |
| `01-express` | Express server, logging and error handling |
| `02-mongodb` | MongoDB models and CRUD for notes |
| `03-validation` | Validation, pagination and search |
| `04-auth` | Users, sessions and private notes |
| `05-mail-and-img` | Password reset by email and avatar upload |

## Author

Oleksandr Priadka: [GitHub](https://github.com/Oleksandr-Priadka) · [LinkedIn](https://www.linkedin.com/in/oleksandr-priadka/)

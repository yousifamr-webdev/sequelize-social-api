# Sequelize Social App

Social media REST API built with Express 5, Sequelize 6 ORM, and MySQL.

![Node.js](https://img.shields.io/badge/Node.js-ESM-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-6-52B0E7?style=flat-square&logo=sequelize&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

## Architecture

- **Bootstrap (`index.js` -> `src/app.controller.js`)**:
  - Loads environment variables from `./config/dev.env`.
  - Initializes MySQL connection (`connectDB()`) and synchronizes Sequelize models (`syncTables()`) on startup.
  - Mounts `/users`, `/posts`, and `/comments` routers; unmatched routes return `400 { message: "Handler not found!" }`.
- **Relational Models (`src/DB/Models/`)**:
  - `UserModel`, `PostModel`, and `CommentModel` with Sequelize associations (users -> posts -> comments).
  - `database.sql` provides a SQL dump of the schema.

## API Surface

- **Users (`/users`)**:
  - `POST /signup` — create user
  - `PUT /:id` — create or update user (`upsert`/update)
  - `GET /by-email` — lookup user by email
  - `GET /:id` — get user by ID
- **Posts (`/posts`)**:
  - `POST /` — create post
  - `DELETE /:postId` — delete post
  - `GET /details` — posts with author/comment details
  - `GET /comment-count` — posts with aggregated comment counts
- **Comments (`/comments`)**:
  - `POST /` — bulk create comments
  - `POST /find-or-create` — find or create a comment
  - `PATCH /:commentId` — update comment
  - `GET /search` — search comments by keyword
  - `GET /newest/:postId` — newest comments for a post
  - `GET /details/:id` — comment details with associations

## Structure

```text
├── config/dev.env     # Environment configuration (loaded by dotenv)
├── database.sql       # MySQL schema dump
├── index.js           # Entry point
└── src/
    ├── DB/
    │   ├── connection.js
    │   └── Models/    # user.model.js, post.model.js, comment.model.js
    ├── Modules/       # User, Post, Comment (controller, service, index)
    └── app.controller.js
```

## Setup & Run

```bash
npm install
# Configure MySQL credentials in config/dev.env (or import database.sql)
npm run dev    # node --watch index.js
```

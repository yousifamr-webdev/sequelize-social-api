# Sequelize Social App

Social media REST API built with Express 5, Sequelize ORM, and MySQL.

![Node.js](https://img.shields.io/badge/Node.js-ESM-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-6-52B0E7?style=flat-square&logo=sequelize&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)

## Features

- Relational data models for `User`, `Post`, and `Comment` with Sequelize associations
- Modular controllers and services per resource
- Includes `database.sql` schema dump

## Structure

```text
src/
├── config/            # Environment config (dev.env)
├── DB/                # Sequelize connection & models (user, post, comment)
├── Modules/           # User, Post, Comment controllers & services
└── app.controller.js  # Express app setup
```

## Setup

```bash
npm install
npm run dev
```

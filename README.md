# Clinic Management System 🏥
A modular Node.js/Express application for managing clinics, patients, medicine, and visits with role-based authentication and EJS-powered UI.

> 🛠️ **Note:** This project was developed during my military service period without any internet access. I contributed to both the **frontend** and **backend** development, utilizing Bootstrap for the UI and LiteSQL for data management.

![Node.js](https://img.shields.io/badge/-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/-Express-000000?style=for-the-badge&logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/-EJS-8C8C8C?style=for-the-badge&logo=ejs&logoColor=white)
![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white)
## 📋 Table of Contents
- [Introduction](#-introduction)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## 📝 Introduction
Clinic Management System is a backend-focused application for clinics to manage patients, medicine inventory, visits, permissions, and user authentication. Designed for healthcare providers and administrators, it streamlines daily operations and record-keeping in a secure, modular environment.

## 🛠 Tech Stack
| Technology  | Purpose                        |
|-------------|--------------------------------|
| Node.js     | Backend runtime                |
| Express     | Web framework                  |
| EJS         | Templating engine              |
| SQLite3     | Database                       |
| JWT         | Authentication                 |
| Axios       | HTTP client (internal use)     |

## ✨ Features
- 🔐 User authentication (JWT, admin bootstrap)
- 👨‍⚕️ Patient management (CRUD, permissions)
- 💊 Medicine inventory (CRUD, import/export, units, categories)
- 📅 Visit scheduling and management
- 🏷️ Degree and special type management
- 🗂️ Role-based permissions
- 📄 EJS-based UI with modular assets
- 📦 SQLite3 database (file-based, easy setup)

## 🏗 Architecture
This is a monolithic Node.js application using Express. All features are organized as modules under `src/modules/`, each with its own routers, controllers, assets, and views. The app uses EJS for server-side rendering and serves static assets per module. Authentication is handled via JWT, with admin credentials bootstrapped from environment variables. The database is SQLite3, accessed via a utility wrapper. No external APIs or cloud services are integrated by default.

## 📁 Project Structure
```
├── src/
│   ├── index.js                # Main entry point
│   ├── modules/
│   │   ├── authentication/     # Auth logic, login, JWT
│   │   ├── patients/           # Patient CRUD, permissions
│   │   ├── medicine/           # Medicine CRUD, import/export
│   │   ├── visits/             # Visit scheduling, types
│   │   ├── degrees/            # Degree management
│   │   ├── specials/           # Special types
│   │   ├── permissions/        # Role/permission types
│   │   ├── home/               # Home page
│   │   ├── common/             # Shared assets/views
│   ├── utils/                  # Logger, DB, validation
│
├── resources/database/         # Example empty DB
├── ignored/database.db         # Default SQLite DB (gitignored)
├── package.json                # Dependencies & scripts
├── .env                        # Environment variables
```

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.x

### Installation
```bash
git clone https://github.com/YousifMHelal/cinic_management.git
cd cinic_management
npm install
```

### Run Locally
```bash
cp .env .env.local # or set up .env manually
npm run dev
```

## 🛡 Environment Variables
| Variable         | Required | Default | Description                       |
|------------------|----------|---------|-----------------------------------|
| `PORT`           | ❌       | 7400    | Server port                       |
| `DATABASE_URL`   | ✅       | —       | SQLite DB file path               |
| `ADMIN_USERNAME` | ✅       | —       | Bootstrap admin username          |
| `ADMIN_PASSWORD` | ✅       | —       | Bootstrap admin password          |
| `JWT_SECRET`     | ✅       | —       | JWT signing secret                |

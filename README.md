# HR ERP System

A powerful, dynamic Enterprise Resource Planning (ERP) and Human Resource Management (HRM) system built with **Laravel 13** (Backend) and **React + Vite** (Frontend). 

This system moves beyond hardcoded HR portals by providing a completely dynamic rule engine. HR Administrators can build custom "Request Types" (e.g., Annual Leave, Remote Work), define specific required fields, map them to policies, and enforce business rules—and the employee-facing portal will render the UI dynamically based on those configurations.

## 🌟 Key Features

- **Multi-Role Authentication**: Support for distinct roles including `company_admin`, `hr_admin`, `hr_employee`, `employee`, and `manager`.
- **Dynamic Request Configuration (Admin)**: 
  - Create and manage parent **Request Groups** (e.g., Leaves, Permissions).
  - Build dynamic **Request Types** where admins can toggle exactly which fields (Start Date, End Date, Reason, Duration) an employee must fill out.
  - Define Balance Modes (Fixed, Policy, or None) and SLA Hours.
- **Dynamic Employee Portal**: 
  - Employees only see fields required by the HR Admin's configuration for that specific request type.
  - Interactive, dynamic timelines showing start dates, end dates, and requested duration.
- **Modern UI/UX**: Built with React, Tailwind CSS, Framer Motion for animations, and Phosphor Icons for a clean, premium, and responsive user experience.

---

## 🏗️ Architecture

The project is structured as a monorepo containing two distinct applications:

1. **Server (`/Server`)**: A RESTful API built with Laravel 13 using SQLite for the database and Laravel Sanctum for API token authentication.
2. **Client (`/Client`)**: A modern Single Page Application (SPA) built with React, TypeScript, and Vite.

### Tech Stack
- **Backend**: PHP 8.2+, Laravel 13, SQLite, Sanctum
- **Frontend**: Node.js, React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Axios, React Router v6

---

## 📂 Directory Structure

```text
HR_ERP/
├── Client/                 # React Frontend Application
│   ├── src/
│   │   ├── components/     # Reusable UI components (Sidebar, Topbar)
│   │   ├── contexts/       # React Context providers (AuthContext)
│   │   ├── layouts/        # Application layouts (Dashboard, Auth)
│   │   ├── lib/            # Utilities and API config (Axios instance)
│   │   └── pages/          # Page components (Login, RequestsPortal, Admin Builders)
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── Server/                 # Laravel Backend Application
│   ├── app/
│   │   ├── Http/
│   │   │   └── Controllers/# API Controllers (Auth, Requests, Admin Config)
│   │   └── Models/         # Eloquent ORM Models
│   ├── database/
│   │   ├── migrations/     # Database schema definitions
│   │   └── seeders/        # MVP database seeders
│   ├── routes/
│   │   └── api.php         # REST API Route definitions
│   ├── composer.json
│   └── artisan
│
└── README.md               # This file
```

---

## 🚀 Getting Started

### Prerequisites
- **PHP** >= 8.2
- **Composer** (PHP Package Manager)
- **Node.js** >= 18.x
- **NPM** or **Yarn**

### 1. Server Setup (Backend)

Open a terminal and navigate to the `Server` directory:
```bash
cd Server
```

Install PHP dependencies:
```bash
composer install
```

Copy the environment file:
```bash
cp .env.example .env
# Note: Ensure DB_CONNECTION is set to sqlite
```

Generate the application key:
```bash
php artisan key:generate
```

Run database migrations and seed the initial MVP data:
```bash
php artisan migrate:fresh --seed
```

Start the Laravel development server:
```bash
php artisan serve
```
*The API will now be running at `http://127.0.0.1:8000`*

### 2. Client Setup (Frontend)

Open a **new** terminal and navigate to the `Client` directory:
```bash
cd Client
```

Install Node dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```
*The web app will now be running at `http://localhost:5173`*

---

## 📖 Usage Guide

### Creating your first Company Admin
1. Open the Client app (`http://localhost:5173`) and navigate to the **Register** page.
2. Select **Company Admin** as your role.
3. Fill out the registration form. This will automatically create a new Company, User, and Employee profile linked together.
4. You will be automatically logged in and redirected to the Dashboard.

### Building Dynamic Requests (Admin Flow)
1. As a `company_admin` or `hr_admin`, look at your Sidebar. You will see an **Administration** section.
2. Navigate to **Request Groups** and create a category (e.g., "Time Off").
3. Navigate to **Request Types**. Create a new type (e.g., "Sick Leave"). 
4. In the Request Type builder, you can configure:
   - Balance Modes & Effect Types
   - Under **Dynamic Form Fields**, toggle checkboxes for what the employee must provide (e.g., Start Date, End Date, Reason).
5. Click **Create Configuration**.

### Submitting a Request (Employee Flow)
1. Go to the **Requests** portal.
2. The "New Request" form will populate. When you select a Request Type, the form will dynamically adjust based on the HR Admin's configuration.
3. Submit your request. It will appear in your timeline with the exact dates, duration, and approval status dynamically parsed!

---

## 🔌 API Endpoints Overview

All API requests (except login/register) require a Bearer token in the `Authorization` header.

**Authentication**
- `POST /api/auth/register` - Multi-role registration
- `POST /api/auth/login` - Authenticate user and receive Sanctum token
- `GET /api/user` - Get current authenticated user profile

**Employee Requests**
- `GET /api/requests` - List user's requests
- `POST /api/requests` - Submit a new request dynamically
- `POST /api/requests/{id}/approve` - Approve a request (Admin/Manager)

**Administration (HR)**
- `GET/POST/PUT/DELETE /api/request-type-groups` - Manage request groups
- `GET/POST/PUT/DELETE /api/admin-request-types` - Manage dynamic request type configurations

---

## 📄 License
This project is proprietary and confidential.

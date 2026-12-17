# GeoInfra – Water Supply Project Progress Dashboard

A full-stack web application for managing and monitoring water supply infrastructure projects. It helps track pipeline progress, completed work, pending work, and project status through an interactive dashboard.

## 🚀 Project Overview

The GeoInfra Water Supply Dashboard provides a centralized platform to manage multiple water supply projects across different locations.

Users can add, update, view, delete, and monitor projects while tracking pipeline completion through automatically calculated progress percentages and project statuses.

## ✨ Features

- **Project Management:** Add, view, update, and delete projects.
- **Dashboard Summary:** View total projects, total pipeline length, completed length, and pending length.
- **Progress Tracking:** Automatically calculate pipeline completion percentage.
- **Project Status:** Automatically identify projects as Not Started, In Progress, or Completed.
- **Status Filtering:** Filter projects based on their current status.
- **Search:** Search projects by project name or location.
- **Interactive Dashboard:** View project progress and status through visual summaries.
- **Database Integration:** Store project information in PostgreSQL.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Java | Backend programming |
| Spring Boot | REST API development |
| Spring Data JPA | Database operations |
| PostgreSQL | Database |
| React.js | Frontend development |
| JavaScript | Frontend logic |
| HTML5 | Page structure |
| CSS3 | Styling |
| Vite | Frontend development server |
| Git & GitHub | Version control |

## 📂 Project Structure

```text
water-supply-dashboard/
│
├── src/
│   └── main/
│       ├── java/com/geoinfra/dashboard/
│       │   ├── controller/
│       │   ├── entity/
│       │   ├── repository/
│       │   ├── service/
│       │   └── dto/
│       │
│       └── resources/
│           └── application.properties
│
├── water-supply-frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── pom.xml
├── mvnw
├── mvnw.cmd
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Prerequisites

Install the following software:

- Java JDK
- PostgreSQL
- Node.js and npm
- Visual Studio Code (recommended)
- Git

### 2. Clone the Repository

```bash
git clone https://github.com/Yashec21/GeoInfra-Water-Supply-Dashboard.git
```

Open the project folder:

```bash
cd GeoInfra-Water-Supply-Dashboard
```

### 3. Configure PostgreSQL

1. Open pgAdmin.
2. Create a database named:

```sql
CREATE DATABASE water_supply_db;
```

3. Open `src/main/resources/application.properties`.
4. Configure your database connection using your local PostgreSQL credentials.

Example:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/water_supply_db
spring.datasource.username=postgres
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=8080
```

Set the `DB_PASSWORD` environment variable to your local PostgreSQL password before starting the backend.

**Never upload your actual database password or other secrets to GitHub.**

### 4. Run the Spring Boot Backend

Open a terminal in the main project folder.

For Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 5. Run the React Frontend

Open a second terminal:

```bash
cd water-supply-frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

## 🔗 REST API Endpoints

Base URL: `http://localhost:8080/api/projects`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/{id}` | Get project by ID |
| POST | `/api/projects` | Add a new project |
| PUT | `/api/projects/{id}` | Update a project |
| DELETE | `/api/projects/{id}` | Delete a project |
| GET | `/api/projects/summary` | Get dashboard summary |
| GET | `/api/projects/filter?status=In%20Progress` | Filter projects by status |

## 📊 Project Calculations

**Pending Pipeline Length**

```text
Pending Length = Total Length - Completed Length
```

**Completion Percentage**

```text
Completion Percentage =
(Completed Length / Total Length) × 100
```

**Project Status**

| Condition | Status |
|---|---|
| Completed length = 0 | Not Started |
| Completed length is between 0 and total | In Progress |
| Completed length = total length | Completed |

## 🖥️ Screenshots

Add your actual project screenshots in this section.

Suggested screenshots:

1. Dashboard overview
2. Add new project form
3. Project portfolio
4. Project status chart
5. Search and status filters

## 🎯 Project Objective

The objective of this project is to simplify water supply infrastructure project monitoring by providing an easy-to-use dashboard for tracking pipeline execution, project progress, and pending work.

## 👨‍💻 Author

**Yash Patil**

GitHub: [Yashec21](https://github.com/Yashec21)

LinkedIn: [Yash Patil](https://www.linkedin.com/in/yashpatilec/)

## 📄 License

This project is licensed under the MIT License.

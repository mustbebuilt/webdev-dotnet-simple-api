# Full-Stack Tutorial: ASP.NET Core Web API & React SPA

Welcome to this step-by-step walkthrough! In this guide, you will learn how to build a modern, high-performance full-stack web application using an **ASP.NET Core Minimal API** backend connected to an **SQLite** database and a **React (Vite)** Single Page Application (SPA) frontend.

---

## 🏗️ Architecture Overview

```mermaid
graph LR
    subgraph Frontend [React SPA - Port 5173]
        App[App.jsx - Master-Detail]
        StaffList[StaffList Component]
        StaffDetails[StaffDetails Component]
        StaffForm[StaffForm Component]
        DeleteModal[DeleteModal Component]
    end

    subgraph Backend [ASP.NET Core Web API - Port 5178]
        Program[Program.cs - Minimal API Routes]
        DbContext[StaffDbContext]
        Model[Staff Model]
    end

    subgraph Database [SQLite Database]
        DB[(Staff.db)]
    end

    App --> StaffList
    App --> StaffDetails
    App --> StaffForm
    App --> DeleteModal

    StaffList -.->|Fetch / Search / Filter| Program
    StaffDetails -.->|Inspect / Select| Program
    StaffForm -.->|POST / PUT JSON| Program
    DeleteModal -.->|DELETE| Program

    Program --> DbContext
    DbContext --> DB
```

---

## 📚 Tutorial Roadmap

1. [**01. Create ASP.NET Core Web API**](./01-create-dotnet-webapi.md) — Initialize the project, configure dependencies, and handle packages.
2. [**02. Database & Data Model**](./02-database-and-model.md) — Set up EF Core SQLite, map the `Staff` table schema, and create `StaffDbContext`.
3. [**03. Minimal API Endpoints**](./03-building-minimal-api-endpoints.md) — Implement full CRUD routes with filtering, validation, CORS, and conflict handling.
4. [**04. Testing the API**](./04-testing-the-api.md) — Test your endpoints using `.http` files, browser URLs, and `curl`.
5. [**05. Setting Up the React Client**](./05-setting-up-react-client.md) — Scaffold a React SPA with Vite, configure dev-server proxies, and apply modern styles.
6. [**06. Building SPA Components**](./06-building-spa-components.md) — Build modular components (`StaffList`, `StaffDetails`, `StaffForm`, `DeleteModal`).
7. [**07. Running & Testing Full-Stack**](./07-running-and-testing-full-stack.md) — Run both projects simultaneously and verify end-to-end functionality.

---

## 🛠️ Prerequisites

- **.NET SDK** (Version 8, 9, or 10) — verify by running `dotnet --version`
- **Node.js** (Version 18+) & **npm** — verify by running `node -v` and `npm -v`
- Any code editor (VS Code, Visual Studio, or Cursor/Antigravity)

---

➡️ **Next Step**: [01. Create ASP.NET Core Web API](./01-create-dotnet-webapi.md)

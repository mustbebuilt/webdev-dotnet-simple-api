# Step 7: Running & Testing the Full-Stack Application

In this final step, you will run both the ASP.NET Core backend and the React frontend simultaneously, test all user flows, and review common troubleshooting steps.

---

## 1. Running Both Applications

Open two separate terminal windows or tabs:

### Terminal 1: Start the .NET Web API
```bash
cd SimpleApi
dotnet watch run
```
- **Backend API URL**: `http://localhost:5178`
- **Swagger / OpenAPI**: `http://localhost:5178/openapi/v1.json`

### Terminal 2: Start the React Client
```bash
cd StaffClient
npm run dev
```
- **Frontend SPA URL**: `http://localhost:5173`

---

## 2. End-to-End Verification Checklist

| Action | What Happens in the SPA | HTTP Method & Route |
| :--- | :--- | :--- |
| **Initial Load** | Fetches all employees and populates the master list. | `GET /api/staff` |
| **Search Filter** | Instantly filters employees by name, title, or email in memory. | Client-side reactive filter |
| **Department Filter** | Filters list to only show selected department. | Client-side reactive filter |
| **Select Employee** | Profile details render in the right pane with zero page reload. | State selection |
| **Add Staff Member** | Right pane opens `StaffForm`, validates inputs, and adds employee. | `POST /api/staff` |
| **Edit Staff Member** | Form pre-populates with employee data, saves updates, and refreshes profile. | `PUT /api/staff/{id}` |
| **Delete Staff Member** | Confirmation dialog appears; upon confirm, record is deleted from SQLite. | `DELETE /api/staff/{id}` |

---

## 3. Common Troubleshooting & FAQs

### ❓ Issue 1: "SQLite Error 8: attempt to write a readonly database"
- **Cause**: The SQLite database file (`Staff.db`) or its parent directory does not have write permissions, or the path had a leading slash (`/Data/Staff.db`) pointing to root.
- **Fix**: Verify your connection string in `appsettings.json` is `Data Source=Data/Staff.db` and run:
  ```bash
  chmod 666 SimpleApi/Data/Staff.db
  chmod 777 SimpleApi/Data
  ```

### ❓ Issue 2: "CORS Error (Access-Control-Allow-Origin)"
- **Cause**: The backend API has not allowed cross-origin requests from the React dev server port.
- **Fix**: In `SimpleApi/Program.cs`, ensure `builder.Services.AddCors(...)` and `app.UseCors()` are enabled before mapping endpoints.

### ❓ Issue 3: "Hot reload out of sync (BadImageFormatException / ENC0118)"
- **Cause**: `dotnet watch` encountered a top-level signature change.
- **Fix**: In the terminal running `dotnet watch run`, press **`Ctrl + R`** to restart the server.

---

## 🎉 Summary

Congratulations! You have built a complete, high-performance full-stack web application:
- **Backend**: Clean, robust, well-validated **ASP.NET Core Minimal API** with **EF Core SQLite**.
- **Frontend**: Responsive, modern **React Single Page Application (SPA)** demonstrating master-detail navigation, component reusability, and instant reactive state synchronization.

---

⬅️ **Previous**: [06. Building SPA Components](./06-building-spa-components.md) | 🏠 **Home**: [00. Overview](./00-overview.md)

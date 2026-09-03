# Step 2: Set Up Database, Data Model & DbContext

In this step, you will inspect the SQLite `Staff.db` database schema, create a C# entity model class, and create an Entity Framework Core `DbContext`.

---

## 1. Understanding the Database Schema

The SQLite database `Staff.db` (located in `Data/Staff.db`) has the following table structure:

```sql
CREATE TABLE IF NOT EXISTS "Staff" (
    "staff_id"    INTEGER PRIMARY KEY AUTOINCREMENT,
    "first_name"  TEXT NOT NULL,
    "last_name"   TEXT NOT NULL,
    "email"       TEXT NOT NULL UNIQUE,
    "department"  TEXT NOT NULL DEFAULT 'General',
    "job_title"   TEXT NOT NULL,
    "hire_date"   TEXT NOT NULL DEFAULT (DATE('now')),
    "salary"      REAL NOT NULL,
    "is_active"   INTEGER NOT NULL DEFAULT 1 CHECK("is_active" IN (0, 1))
);
```

---

## 2. Create the `Staff` Entity Model

Create a new file at `Models/Staff.cs`:

```csharp
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SimpleApi.Models;

[Table("Staff")]
public class Staff
{
    [Key]
    [Column("staff_id")]
    public int StaffId { get; set; }

    [Required]
    [Column("first_name")]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    [Column("last_name")]
    public string LastName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [Column("email")]
    public string Email { get; set; } = string.Empty;

    [Column("department")]
    public string Department { get; set; } = "General";

    [Required]
    [Column("job_title")]
    public string JobTitle { get; set; } = string.Empty;

    [Column("hire_date")]
    public DateOnly HireDate { get; set; } = DateOnly.FromDateTime(DateTime.Today);

    [Column("salary")]
    public decimal Salary { get; set; }

    [Column("is_active")]
    public bool IsActive { get; set; } = true;
}
```

### Key Annotations:
- `[Table("Staff")]`: Maps the class to the `Staff` SQLite table.
- `[Key]` & `[Column("staff_id")]`: Maps the primary key identifier.
- `[Required]` & `[EmailAddress]`: Enforces validation rules on input payloads.
- `DateOnly`: Naturally represents the `YYYY-MM-DD` date stored in SQLite text fields.

---

## 3. Create the `StaffDbContext`

Create a new file at `Data/StaffDbContext.cs`:

```csharp
using Microsoft.EntityFrameworkCore;
using SimpleApi.Models;

namespace SimpleApi.Data;

public class StaffDbContext : DbContext
{
    public StaffDbContext(DbContextOptions<StaffDbContext> options) : base(options)
    {
    }

    public DbSet<Staff> Staff => Set<Staff>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Staff>(entity =>
        {
            entity.HasKey(e => e.StaffId);
            entity.HasIndex(e => e.Email).IsUnique();
        });
    }
}
```

---

## 4. Configure `appsettings.json`

Open `appsettings.json` and add the connection string pointing to your SQLite database file:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=Data/Staff.db"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

> [!NOTE]
> Ensure the connection string uses a relative path like `Data Source=Data/Staff.db` rather than an absolute root path like `/Data/Staff.db`.

---

⬅️ **Previous**: [01. Create Web API](./01-create-dotnet-webapi.md) | ➡️ **Next Step**: [03. Minimal API Endpoints](./03-building-minimal-api-endpoints.md)

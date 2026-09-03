using Microsoft.EntityFrameworkCore;
using SimpleApi.Data;
using SimpleApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Configure SQLite Database
var rawConnectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? "Data Source=Data/Staff.db";

var connectionString = rawConnectionString;

// Resolve database path reliably across relative, absolute, and slash-prefixed formats
if (rawConnectionString.StartsWith("Data Source=", StringComparison.OrdinalIgnoreCase))
{
    var rawPath = rawConnectionString["Data Source=".Length..].Trim(';', ' ');
    var cleanRelative = rawPath.TrimStart('/', '\\');

    var candidates = new[]
    {
        Path.GetFullPath(Path.Combine(builder.Environment.ContentRootPath, cleanRelative)),
        Path.GetFullPath(Path.Combine(builder.Environment.ContentRootPath, "..", cleanRelative)),
        Path.GetFullPath(Path.Combine(Directory.GetCurrentDirectory(), cleanRelative)),
        Path.GetFullPath(Path.Combine(Directory.GetCurrentDirectory(), "..", cleanRelative)),
        Path.IsPathRooted(rawPath) && File.Exists(rawPath) ? rawPath : null
    }.Where(p => !string.IsNullOrEmpty(p)).Select(p => p!).ToArray();

    var matchedPath = candidates.FirstOrDefault(File.Exists) ?? candidates[0];
    connectionString = $"Data Source={matchedPath}";
    Console.WriteLine($"[StaffDb] Using SQLite database file: {matchedPath}");
}

builder.Services.AddDbContext<StaffDbContext>(options =>
    options.UseSqlite(connectionString));

// Add CORS support for frontend clients (React/Vite)
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// Add OpenAPI / Swagger support
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors();

// Map Staff Endpoints
var staffApi = app.MapGroup("/api/staff")
    .WithTags("Staff");

// GET: All staff members (with optional query filters)
staffApi.MapGet("/", async (StaffDbContext db, string? department, bool? activeOnly, string? search) =>
{
    var query = db.Staff.AsQueryable();

    if (!string.IsNullOrWhiteSpace(department))
    {
        query = query.Where(s => s.Department.ToLower() == department.ToLower());
    }

    if (activeOnly.HasValue)
    {
        query = query.Where(s => s.IsActive == activeOnly.Value);
    }

    if (!string.IsNullOrWhiteSpace(search))
    {
        var term = search.Trim().ToLower();
        query = query.Where(s =>
            s.FirstName.ToLower().Contains(term) ||
            s.LastName.ToLower().Contains(term) ||
            s.Email.ToLower().Contains(term) ||
            s.JobTitle.ToLower().Contains(term));
    }

    return Results.Ok(await query.ToListAsync());
})
.WithName("GetAllStaff");

// GET: Single staff member by ID
staffApi.MapGet("/{id:int}", async (int id, StaffDbContext db) =>
{
    var staff = await db.Staff.FindAsync(id);
    return staff is not null 
        ? Results.Ok(staff) 
        : Results.NotFound(new { Message = $"Staff member with ID {id} was not found." });
})
.WithName("GetStaffById");

// POST: Create a new staff member
staffApi.MapPost("/", async (Staff staff, StaffDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(staff.FirstName) || string.IsNullOrWhiteSpace(staff.LastName))
    {
        return Results.BadRequest(new { Message = "First name and last name are required." });
    }

    if (string.IsNullOrWhiteSpace(staff.Email))
    {
        return Results.BadRequest(new { Message = "Email address is required." });
    }

    var emailTrimmed = staff.Email.Trim();
    var emailExists = await db.Staff.AnyAsync(s => s.Email.ToLower() == emailTrimmed.ToLower());
    if (emailExists)
    {
        return Results.Conflict(new { Message = $"The email '{staff.Email}' is already in use by another staff member." });
    }

    try
    {
        staff.StaffId = 0;
        staff.Email = emailTrimmed;
        staff.FirstName = staff.FirstName.Trim();
        staff.LastName = staff.LastName.Trim();
        staff.JobTitle = staff.JobTitle?.Trim() ?? "";
        staff.Department = string.IsNullOrWhiteSpace(staff.Department) ? "General" : staff.Department.Trim();

        db.Staff.Add(staff);
        await db.SaveChangesAsync();

        return Results.Created($"/api/staff/{staff.StaffId}", staff);
    }
    catch (DbUpdateException ex)
    {
        return Results.BadRequest(new { Message = $"Database update failed: {ex.InnerException?.Message ?? ex.Message}" });
    }
})
.WithName("CreateStaff");

// PUT: Update an existing staff member
staffApi.MapPut("/{id:int}", async (int id, Staff inputStaff, StaffDbContext db) =>
{
    var existingStaff = await db.Staff.FindAsync(id);
    if (existingStaff is null)
    {
        return Results.NotFound(new { Message = $"Staff member with ID {id} was not found." });
    }

    if (string.IsNullOrWhiteSpace(inputStaff.FirstName) || string.IsNullOrWhiteSpace(inputStaff.LastName))
    {
        return Results.BadRequest(new { Message = "First name and last name are required." });
    }

    if (string.IsNullOrWhiteSpace(inputStaff.Email))
    {
        return Results.BadRequest(new { Message = "Email address is required." });
    }

    var emailTrimmed = inputStaff.Email.Trim();
    var emailInUse = await db.Staff.AnyAsync(s => s.Email.ToLower() == emailTrimmed.ToLower() && s.StaffId != id);
    if (emailInUse)
    {
        return Results.Conflict(new { Message = $"The email '{inputStaff.Email}' is already in use by another staff member." });
    }

    try
    {
        existingStaff.FirstName = inputStaff.FirstName.Trim();
        existingStaff.LastName = inputStaff.LastName.Trim();
        existingStaff.Email = emailTrimmed;
        existingStaff.Department = string.IsNullOrWhiteSpace(inputStaff.Department) ? "General" : inputStaff.Department.Trim();
        existingStaff.JobTitle = inputStaff.JobTitle?.Trim() ?? "";
        existingStaff.HireDate = inputStaff.HireDate;
        existingStaff.Salary = inputStaff.Salary;
        existingStaff.IsActive = inputStaff.IsActive;

        await db.SaveChangesAsync();
        return Results.NoContent();
    }
    catch (DbUpdateException ex)
    {
        return Results.BadRequest(new { Message = $"Database update failed: {ex.InnerException?.Message ?? ex.Message}" });
    }
})
.WithName("UpdateStaff");

// DELETE: Delete a staff member
staffApi.MapDelete("/{id:int}", async (int id, StaffDbContext db) =>
{
    var staff = await db.Staff.FindAsync(id);
    if (staff is null)
    {
        return Results.NotFound(new { Message = $"Staff member with ID {id} was not found." });
    }

    try
    {
        db.Staff.Remove(staff);
        await db.SaveChangesAsync();
        return Results.NoContent();
    }
    catch (DbUpdateException ex)
    {
        return Results.BadRequest(new { Message = $"Database delete failed: {ex.InnerException?.Message ?? ex.Message}" });
    }
})
.WithName("DeleteStaff");

app.Run();

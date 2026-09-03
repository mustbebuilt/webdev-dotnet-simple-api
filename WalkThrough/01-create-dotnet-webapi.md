# Step 1: Create the ASP.NET Core Web API Project

In this step, you will initialize a new ASP.NET Core Web API project using .NET Minimal APIs and install the necessary NuGet packages.

---

## 1. Create the Web API Project

Run the following command in your terminal to create a new project named `SimpleApi`:

```bash
dotnet new webapi -n SimpleApi
```

This creates a project directory called `SimpleApi` containing:
- `Program.cs` — The application entry point and route configuration.
- `SimpleApi.csproj` — The project file specifying target framework and dependencies.
- `appsettings.json` — Application configuration settings.
- `SimpleApi.http` — Pre-configured file for sending test HTTP requests.
- `Properties/launchSettings.json` — Port configurations for local development.

---

## 2. Add Entity Framework Core SQLite

Navigate into the newly created directory and add the EF Core SQLite provider:

```bash
cd SimpleApi
dotnet add package Microsoft.EntityFrameworkCore.Sqlite
```

---

## 3. Configure `SimpleApi.csproj`

Ensure your `SimpleApi.csproj` file contains the required packages:

```xml
<Project Sdk="Microsoft.NET.Sdk.Web">

  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Microsoft.AspNetCore.OpenApi" Version="10.0.9" />
    <PackageReference Include="Microsoft.EntityFrameworkCore.Sqlite" Version="10.0.11" />
    <PackageReference Include="Microsoft.OpenApi" Version="2.7.5" />
  </ItemGroup>

</Project>
```

> [!TIP]
> Explicitly referencing `Microsoft.OpenApi` version `2.7.5` or higher prevents vulnerable transitive dependencies (`warning NU1903`).

---

## 4. Verify Project Build

Test that the project restores and builds cleanly:

```bash
dotnet build
```

You should see:
```text
Build succeeded.
    0 Warning(s)
    0 Error(s)
```

---

⬅️ **Previous**: [00. Overview](./00-overview.md) | ➡️ **Next Step**: [02. Database & Data Model](./02-database-and-model.md)

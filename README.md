FinPilot — Repository Overview

This README explains the repository layout and how to run the backend and frontend.

Repository root

- [FinPilot.sln](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.sln>)
  - The Visual Studio solution file. Open this in Visual Studio to load the API project.

- [FinPilot.Api/](<C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/>)
  - The .NET Web API project (C#) that implements the backend.

- [FinPilot.WebApp/](<C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.WebApp/>)
  - Angular frontend with Tailwind CSS, authenticated financial dashboard, and CRUD screens for the API resources.

- proxy.conf.json (root)
  - Proxy configuration used by the frontend dev server to forward /api calls to the backend during development.

- tailwind.config.cjs (root)
  - Legacy Tailwind configuration from the earlier scaffold attempt. The Angular app uses its own Tailwind/PostCSS setup in FinPilot.WebApp.

- package.json / package-lock.json (root)
  - Legacy root-level npm files. The frontend dependencies and scripts are managed in FinPilot.WebApp.

- .git/ .vs/ node_modules/
  - Standard folders for git, Visual Studio workspace state, and installed node packages. The root node_modules folder is from the earlier scaffold attempt.

FinPilot.Api (backend) — folder breakdown

Open the folder: [FinPilot.Api/](<C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/>)

- Controllers/
  - API controllers expose endpoints. Example: [AuthController.cs](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/Controllers/AuthController.cs>) handles register/login.

- Data/
  - [FinPilotDbContext.cs](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/Data/FinPilotDbContext.cs>) — EF Core DbContext that contains DbSet properties for Incomes, Expenses, SavingsGoals, InsurancePolicies and wires Identity tables.

- Dtos/
  - Simple request/response DTO classes used by controllers (e.g., LoginDto, RegisterDto).

- Models/
  - Domain and identity models: [ApplicationUser.cs](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/Models/ApplicationUser.cs>), [Income.cs](</C:/C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/Models/Income.cs>), [Expense.cs](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/Models/Expense.cs>), [SavingsGoal.cs](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/Models/SavingsGoal.cs>), [InsurancePolicy.cs](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/Models/InsurancePolicy.cs>)

- Services/
  - Application services (e.g., [JwtService.cs](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/Services/JwtService.cs>) which generates JWT tokens).

- Program.cs
  - App startup and DI configuration. Configures EF Core, Identity, JWT authentication, CORS, Swagger and registers services.

- appsettings.json
  - Contains connection string (DefaultConnection) and JwtSettings (secret, issuer, audience, expiry). Update the Secret before production.

How to open and run the backend in Visual Studio

1. Open Visual Studio (2022 or newer recommended).
2. File → Open → Project/Solution → open [FinPilot.sln](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.sln>). The FinPilot.Api project will appear in Solution Explorer.
3. Restore NuGet packages: Build → Restore NuGet Packages.
4. Optionally install the EF tools if you need migrations locally:
   - dotnet tool install --global dotnet-ef
5. Create and apply migrations (from repo root):
   - dotnet ef migrations add Initial -p FinPilot.Api -s FinPilot.Api
   - dotnet ef database update -p FinPilot.Api -s FinPilot.Api
6. Run: Set FinPilot.Api as the Startup Project and press F5. The API will run with Swagger enabled in Development.

### Run the frontend

1. Start `FinPilot.Api` with its `http` launch profile at `http://localhost:5101`.
2. In a terminal, run `cd FinPilot.WebApp`, `npm install`, and `npm start`.
3. Open `http://localhost:4200` and sign in or register. The frontend proxy sends `/api` requests to the backend.

The dashboard derives spending categories from expenses because the API does not expose a separate categories endpoint.

Docker and Running Together

- If you want Docker support, the next step is to add:
  - A Dockerfile for FinPilot.Api
  - A Dockerfile for FinPilot.WebApp
  - docker-compose.yml to run API, WebApp (optional), and a SQL Server container

"}]}]
FinPilot — Repository Overview

This README explains what each folder and important file in the repository is for, and provides next steps to run the backend and scaffold the frontend.

Repository root

- [FinPilot.sln](</C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.sln>)
  - The Visual Studio solution file. Open this in Visual Studio to load the API project.

- [FinPilot.Api/](<C:/Users/Aseza Mbolekwa/sources/repos/Financial Assist/FinPilot.Api/>)
  - The .NET Web API project (C#) that implements the backend.

- [FinPilot.WebApp/] (Not present yet)
  - Intended Angular frontend project folder. The frontend scaffold did not complete because Node.js on the machine needs upgrading. After upgrading Node, the Angular app will be created here.

- proxy.conf.json (root)
  - Proxy configuration used by the frontend dev server to forward /api calls to the backend during development.

- tailwind.config.cjs (root)
  - Tailwind CSS configuration (created as part of the frontend scaffold attempt). It will be used by the Angular app once created.

- package.json / package-lock.json (root)
  - These files exist because an npm command ran in the repo root during the failed frontend scaffold. Once the frontend is recreated inside FinPilot.WebApp, you will typically have package.json inside that folder instead.

- .git/ .vs/ node_modules/
  - Standard folders for git, Visual Studio workspace state, and installed node packages. node_modules at repo root is from the earlier attempt and can be removed once frontend is recreated correctly.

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

Notes about the frontend (FinPilot.WebApp)

- The Angular frontend scaffold did not finish earlier because the machine had Node.js v20 while the Angular CLI used required Node v22+. To create the frontend, upgrade Node (v24 recommended) or use nvm for Windows.

- Recommended steps to create the frontend after upgrading Node:
  - From repo root:
    - npx @angular/cli@latest new FinPilot.WebApp --routing --style css --strict --skip-git
    - cd FinPilot.WebApp
    - npm install
    - npm install -D tailwindcss postcss autoprefixer
    - npx tailwindcss init -p
    - Update tailwind.config.cjs content to scan ./src/**/*.{html,ts}
    - Add Tailwind directives to src/styles.css: @tailwind base; @tailwind components; @tailwind utilities;
  - Use proxy.conf.json (already present at repo root) or create a proxy inside FinPilot.WebApp to forward /api calls to the backend during dev.

- Once created, you can keep the frontend as a separate project (open it in VS Code or WebStorm) or add it to the solution as a Solution Folder (Visual Studio does not load Angular projects as C# projects). I recommend keeping the frontend development in VS Code and backend in Visual Studio.

Docker and Running Together

- If you want Docker support, the next step is to add:
  - A Dockerfile for FinPilot.Api
  - A Dockerfile for FinPilot.WebApp
  - docker-compose.yml to run API, WebApp (optional), and a SQL Server container

Next actions / recommendations

- Upgrade Node.js to v24+ and tell me when done so I can create the Angular frontend inside FinPilot.WebApp and move the existing tailwind and proxy files into it.
- If you want, add Dockerfiles now so you can run everything with docker-compose.

If you prefer, I can also create this README as a markdown file in the repo root (so it appears in the repository). Would you like me to save this README file into the repository now?"}]}]
# FinPilot

FinPilot is a personal finance management application with a .NET backend and a separate Angular frontend. The backend handles authentication and data persistence for income, expenses, savings goals, and insurance policies. The frontend is developed independently in the `FinPilot.WebApp` project and styled with Tailwind CSS using a muted, low-contrast palette.

## Repository structure

- `FinPilot.Api/` ? ASP.NET Core Web API project
- `FinPilot.WebApp/` ? Angular frontend project
- `proxy.conf.json` ? local development proxy for API requests
- `FinPilot.sln` ? .NET solution file

## Backend summary

The backend uses ASP.NET Core Identity with JWT authentication. It exposes endpoints for registering and signing in users, and it stores each user?s financial records separately using a `UserId` field on every record. The main domains are:

- Income
- Expenses
- Savings goals
- Insurance policies

The API is configured in `FinPilot.Api/Program.cs` and the database context is in `FinPilot.Api/Data/FinPilotDbContext.cs`.

## Frontend summary

The frontend project lives in `FinPilot.WebApp/` as a separate Angular app. It is configured to talk to the backend using a proxy during local development. Styling uses Tailwind with neutral colors so the app stays understated and easy to read.

## Local setup

### Backend

1. Open the solution in Visual Studio or run the API from the command line.
2. Ensure the .NET API is running on `https://localhost:7013` in Development mode.
3. If you need to create or update the database, use EF Core migrations.

### Frontend

1. Go to `FinPilot.WebApp/`
2. Run `npm install`
3. Run `npm start`
4. Open `http://localhost:4200`

## Design notes

- The app uses a soft neutral palette instead of bright accent colors.
- The frontend is intentionally separate from the backend project to keep responsibilities clean.
- The backend is the source of truth for the data model, while the Angular app focuses on presentation and user interaction.

## Important notes

This project is currently wired for local development, not production. The JWT secret and database connection string in the backend are intended to be replaced or secured before deployment.


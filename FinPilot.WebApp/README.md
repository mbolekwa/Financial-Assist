# FinPilot Web App

This is the Angular frontend for the FinPilot personal finance API. It is intentionally kept as a separate project under the repository root so the backend and frontend can be developed independently while still using the same source tree.

## Tech stack

- Angular 18
- Tailwind CSS
- JWT-based authentication against the .NET API
- Neutral, low-contrast styling for a calm dashboard look

## Run locally

1. Start the backend API from the `FinPilot.Api` project.
2. In this folder, install dependencies if needed:

   ```bash
   npm install
   ```

3. Run the Angular app:

   ```bash
   npm start
   ```

4. Open the app in the browser at `http://localhost:4200` and the Angular dev server will proxy API calls to the backend.

## Backend integration

The app expects the API to be available on `https://localhost:7013` during local development. The proxy configuration is defined in the repo-level `proxy.conf.json` and used by the app startup script.

## Notes

- Authentication is handled with JWT tokens stored in local storage.
- Styling uses a restrained palette of whites, stone, and neutral tones to keep the interface subtle and professional.
- The dashboard reads from these protected API endpoints:
  - `/api/auth/login`
  - `/api/auth/register`
  - `/api/incomes`
  - `/api/expenses`
  - `/api/savingsGoals`
  - `/api/insurancePolicies`


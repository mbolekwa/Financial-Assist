## FinPilot WebApp

Angular 20 application styled with Tailwind CSS. The dashboard signs in through the API, loads the current user's income, expenses, savings goals, and insurance policies, and lets the user create, update, and delete each resource. Spending categories are calculated from the `Category` values in the expenses response; the backend does not expose a separate categories endpoint.

### Run locally

1. Start the API using the `https` launch profile (`https://localhost:7013`).
2. From this folder, install dependencies and start Angular:

   ```powershell
   npm install
   npm start
   ```

3. Open the local URL printed by Angular (usually `http://localhost:4200`), then sign in or register.

The Angular dev-server proxy forwards `/api` requests to the API's HTTPS endpoint, avoiding an HTTP-to-HTTPS redirect that can drop the bearer token. The JWT is kept in browser local storage and sent as a bearer token on API calls.

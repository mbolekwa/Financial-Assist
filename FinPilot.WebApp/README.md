FinPilot.WebApp — Frontend scaffold (Angular + Tailwind)

This folder is a placeholder. Run the included setup-frontend.ps1 script from the repository root to scaffold a full Angular frontend.

Steps (on your machine):

1) Install Node.js (v24+ recommended): https://nodejs.org/
2) Open PowerShell in the repo root:
   cd "C:\Users\Aseza Mbolekwa\sources\repos\Financial-Assist"
3) Run the setup script:
   .\setup-frontend.ps1

What the script does:
- Uses npx @angular/cli@latest to create FinPilot.WebApp with routing and strict TypeScript
- Installs dependencies (npm install)
- Installs Tailwind (tailwindcss, postcss, autoprefixer) and runs tailwind init
- Adds Tailwind directives to src/styles.css and copies proxy.conf.json into the app
- Modifies package.json start script to run ng serve with the proxy

After the script finishes:
- cd FinPilot.WebApp
- npm start
- The app will run at the URL shown in the console (e.g., http://localhost:4200) and the proxy will forward /api calls to the backend.

Notes:
- If your machine previously had Node v20 and Angular CLI required a newer version, upgrade Node or use nvm for Windows.
- If you want the frontend files committed to this repo, run the script then git add/commit the created files locally. The script uses --skip-git when creating the Angular app to avoid creating a nested git repo.

If you want, I can then add a basic Angular service that calls the API endpoints and simple components for dashboard, incomes, expenses, savings, and insurance. Tell me when the scaffold is created and tested and I'll add the Angular code files.
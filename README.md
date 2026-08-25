# BlueTech Website

This workspace contains a Java backend and a React frontend for the BlueTech website.

## Backend

Path: `backend`

1. Install Maven if needed.
2. Update `backend/src/main/resources/application.properties` with a real SMTP host, port, username, password, and recipient email.
3. Run the backend:
   ```powershell
   cd backend
   mvn spring-boot:run
   ```

The backend runs on `http://localhost:8080` and exposes the contact endpoint at `/api/contact`.

## Frontend

Path: `frontend`

1. Install dependencies:
   ```powershell
   cd frontend
   npm install
   ```
2. Run the frontend:
   ```powershell
   npm run dev
   ```

The frontend runs on `http://localhost:3000` and proxies API requests to the backend.

## Notes

- The contact form sends data to the backend, which forwards it to the configured email recipient.
- Update the SMTP settings in `backend/src/main/resources/application.properties` before using "Contact Us" in production.

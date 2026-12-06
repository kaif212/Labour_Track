# LabourTrack – Daily Wage Labour Attendance & Payment Platform
Stack: HTML5 + CSS3 + JavaScript (frontend), Node.js + Express (backend), JWT + bcrypt auth, JSON-file storage.
## Run locally
npm install && npm start  → http://localhost:3000
Demo: ramesh@demo.in / Demo@123 | Admin: admin@labour.in / Admin@123
## Deploy (Render – free)
1. Push this folder to GitHub. 2. Render → New Web Service → pick repo.
3. Build: `npm install`  Start: `npm start`  4. Env var: JWT_SECRET=<any long random string>
Note: free Render disk resets on redeploy; data re-seeds with demo data. For permanent data, swap data.json for MongoDB/PostgreSQL.
## Pages
index (Login/Register), dashboard, workers, attendance, wages, payments, admin

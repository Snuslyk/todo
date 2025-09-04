# ToDo App — Neo Dashboard
- Backend: Node.js + Express + TypeScript + libsql (@libsql/client)
- Frontend: React + TS + Redux Toolkit + MUI (neon dashboard dark)

## Run
```bash
cd server
npm i
# optional (override admin creds)
# PowerShell: $env:ADMIN_LOGIN="myadmin"; $env:ADMIN_PASSWORD="supersecret"
npm run dev

cd ../client
npm i
npm run dev
# http://localhost:5173
```
Admin login defaults to `admin` / `123` but UI fields are empty; override by env vars above.

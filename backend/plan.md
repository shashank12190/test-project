# Laptop par MongoDB password lagane ke steps

- [x] **1. User banayein** (auth on karne se pehle). Compass mein connect karke MongoDB shell kholein:

```js
use admin
db.createUser({ user: "admin", pwd: "ADMIN_PASSWORD", roles: ["root"] })

use testapp
db.createUser({ user: "appuser", pwd: "APP_PASSWORD", roles: [{ role: "readWrite", db: "testapp" }] })
```

Dono mein `{ ok: 1 }` aana chahiye.

- [x] **2. Auth on karein.** Notepad ko **Run as administrator** se kholkar ye file kholein:

```
C:\Program Files\MongoDB\Server\8.3\bin\mongod.cfg
```

`#security:` line ho to use isse badal dein, warna neeche jod dein (`authorization` se pehle 2 space, Tab nahi):

```yaml
security:
  authorization: enabled
```

- [x] **3. Service restart** (PowerShell, administrator):

```powershell
Restart-Service MongoDB
```

- [x] **4. `backend/.env`** mein `MONGO_URI` wali line badlein:

```
MONGO_URI=mongodb://appuser:APP_PASSWORD@127.0.0.1:27017/testapp?authSource=testapp
```

- [x] **5. App restart** karein (`Ctrl+C`, phir `npm run dev`)

- [x] **6. Check:**

```powershell
curl.exe -i http://localhost:3000/api/users
```

Test User dikhe to sab theek hai. Compass ab is URI se connect hoga:

```
mongodb://admin:ADMIN_PASSWORD@127.0.0.1:27017/?authSource=admin
```

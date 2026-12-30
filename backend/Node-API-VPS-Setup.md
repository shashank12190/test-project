# Node.js API ko VPS par chalana

**Server:** Hostinger KVM 2, Ubuntu 26.04 LTS
**IP:** 200.141.11.29
**React app:** `/var/www/myapp`
**API:** `/var/www/api`, port 5000

```
Browser → Nginx (80) → /      → React files (/var/www/myapp)
                     → /api/  → Node API (localhost:5000)
```

> Port 5000 firewall mein **nahi kholna hai**. API tak log Nginx ke zariye pahunchenge.
> Is file mein password, passphrase ya `.env` ki secret values kabhi na likhein.

---

## Mera server.js

```javascript
require("dotenv").config();
const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/api/hello", (req, res) => {
  res.send("hello");
});

app.listen(port, () => {
  console.log(`server runs on port ${port}`);
});
```

---

## Part 1: Server taiyar karein (sirf ek baar)

Kahan: **Web console**

- [ ] **1. Node.js aur PM2 install**

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
```
```bash
apt install -y nodejs && npm install -g pm2
```
```bash
node -v && pm2 -v
```

`v24...` aur PM2 ka number aana chahiye.

- [ ] **2. API ke liye alag user aur folder** (root se chalana safe nahi)

```bash
adduser --disabled-password --gecos "" nodeapp
```
```bash
mkdir -p /var/www/api
```

---

## Part 2: Code bhejein

Kahan: **Laptop, WinSCP**

- [ ] **3.** Right side mein `Ctrl+O` dabakar `/var/www/api` kholein
- [ ] **4.** Yeh files daalein:
  - `server.js`
  - `package.json`
  - `package-lock.json`

`node_modules` aur `.env` **na bhejein**.

---

## Part 3: API chalayein

Kahan: **Web console**

- [ ] **5. `.env` banayein**

```bash
echo "PORT=5000" > /var/www/api/.env
```

- [ ] **6. Folder `nodeapp` user ko dein**

```bash
chown -R nodeapp:nodeapp /var/www/api && chmod 600 /var/www/api/.env
```

- [ ] **7. Packages install karein**

```bash
su - nodeapp -c "cd /var/www/api && npm install express dotenv"
```

- [ ] **8. API chalu karein**

```bash
su - nodeapp -c "cd /var/www/api && pm2 start server.js --name api && pm2 save"
```

- [ ] **9. Test karein**

```bash
curl http://localhost:5000/api/hello
```

`hello` aana chahiye.

- [ ] **10. Server restart par API khud chalu ho**

```bash
pm2 startup systemd -u nodeapp --hp /home/nodeapp
```

---

## Part 4: Nginx se jodein

Kahan: **Web console**

> **SSL laga chuke hain to yeh block paste na karein**, warna SSL ki setting mit jayegi.
> Tab maujooda file mein sirf `location /api/ { ... }` wala hissa jodein.

- [ ] **11. Purani setting ka backup**

```bash
cp /etc/nginx/sites-available/default /root/nginx-default-backup
```

- [ ] **12. Nayi setting** (poora block ek saath paste karein)

```bash
cat > /etc/nginx/sites-available/default <<'EOF'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;
    root /var/www/myapp;
    index index.html;

    location /api/ {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
EOF
```

- [ ] **13. Jaanchein aur lagu karein**

```bash
nginx -t && systemctl reload nginx
```

- [ ] **14.** Browser mein kholein: http://200.141.11.29/api/hello

---

## Part 5: React mein dikhayein

Kahan: **Laptop**

- [ ] **15. Code** (API text bhejti hai, isliye `res.text()`)

```jsx
import { useEffect, useState } from "react";

function Hello() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/hello")
      .then((res) => res.text())
      .then((data) => setMsg(data));
  }, []);

  return <h1>{msg}</h1>;
}

export default Hello;
```

`localhost:5000` na likhein, sirf `/api/hello`.

- [ ] **16. Build**

```bash
npm run build
```

- [ ] **17.** Build ke andar ki files WinSCP se `/var/www/myapp` mein daalein
- [ ] **18.** http://200.141.11.29 kholein aur `Ctrl+F5` dabayein

---

## Baad mein API ka code badalna ho

1. WinSCP se nayi `server.js` `/var/www/api` mein daalein
2. Web console mein:

```bash
chown -R nodeapp:nodeapp /var/www/api
```
```bash
su - nodeapp -c "pm2 restart api"
```

Naya package joda ho to `package.json` bhi bhejein, aur restart se pehle:

```bash
su - nodeapp -c "cd /var/www/api && npm install"
```

---

## Kaam ki commands

| Kaam | Command |
|---|---|
| API chal rahi hai? | `su - nodeapp -c "pm2 list"` |
| API ke logs | `su - nodeapp -c "pm2 logs api --lines 20 --nostream"` |
| API restart | `su - nodeapp -c "pm2 restart api"` |
| Nginx ki galtiyan | `tail -n 50 /var/log/nginx/error.log` |

---

## Problem aaye to

| Dikh raha hai | Kya karein |
|---|---|
| `502 Bad Gateway` | API band hai. `pm2 list` aur logs dekhein |
| `Cannot find module 'express'` | Step 7 dobara chalayein |
| `EADDRINUSE` | Port 5000 par pehle se kuch chal raha hai |
| `/api/hello` par React ka page khulta hai | Nginx mein `/api/` nahi juda, step 12 aur 13 dekhein |
| `nginx -t` mein error | `cp /root/nginx-default-backup /etc/nginx/sites-available/default` se purani setting wapas layein |

---

## Iske baad

- [ ] SSL lagana (free, Let's Encrypt)
- [ ] MongoDB Atlas jodna
- [ ] Password se SSH login band karna
- [ ] Apna domain jodna
- [ ] Git aur CI/CD

# Backend tasks: Signup aur Login

## Objective

User register aur login kar sake, JWT `httpOnly` cookie mein rahe, aur React app protected pages dikha sake.

`[x]` ka matlab code mein ho chuka hai.

## Backend (Express 5)

### 1. app.js (abhi `server.js`) ka order

- [x] `cors({ origin: "<React ka poora URL>", credentials: true })`, origin mein `*` nahi chalega
- [x] `express.json()`
- [ ] `cookieParser()`
- [x] Routes
- [x] `notFound`
- [x] `errorHandler`, sabse aakhir mein

### 2. User model

- [ ] Schema: `name`, `email` (required, unique), `password` (required). Abhi `name` ki jagah `userName` hai, aur `contactNumber` bhi required hai
- [ ] `pre("save")` hook mein `bcrypt.hash` (abhi controller mein hota hai, hook banne pe wahan se hatao)
- [ ] Hook mein pehle `this.isModified("password")` check karo, warna har save par password dobara hash hoga
- [ ] `userSchema.methods.comparePassword` mein `bcrypt.compare`
- [ ] Dono mein normal function, arrow function nahi

### 3. utils/generateToken.js

- [ ] `jwt.sign` mein user id, `.env` wali secret key aur expiry (abhi `authController.js` mein hai)

### 4. Register API (abhi `POST /api/users`)

- [x] Koi field khaali: `400`
- [x] Email ka format galat ya password 8 akshar se chhota: `400`
- [ ] Email pehle se hai: `409`, "Email is already registered" (`409` hai, message badalna hai)
- [x] `User.create`
- [ ] Token banakar cookie mein daalo
- [ ] `201` ke saath `id`, `name`, `email` bhejo (abhi poora user object jata hai, password ke bina)

### 5. Login API (abhi `POST /api/login`)

- [ ] Email ya password khaali: `400`, "Email and password are required"

- [ ] `await User.findOne({ email })`
- [ ] User na mile ya password galat ho: dono mein `401`, "Invalid email or password" (`401` hai, message badalna hai)
- [ ] Token banakar cookie mein daalo
- [ ] `200` ke saath `id`, `name`, `email` bhejo, hashed password kabhi nahi (abhi poora user object jata hai)

### 6. Cookie options

- [x] `httpOnly: true` aur `maxAge` (token ki expiry jitna)
- [x] `secure` sirf production mein `true`

### 7. Middlewares

- [ ] `authMiddleware.js`: `req.cookies.token` lo, `jwt.verify` karo, user ko `req.user` mein daalo. Token na ho, galat ho ya user na mile to `401`
- [x] `notFound.js`: galat URL par `404`
  - [x] `middlewares/notFound.js` file banao
  - [x] `res.status(404).json(...)` wala function likho aur `export default` karo
  - [x] `server.js` mein import karo
  - [x] Sab routes ke baad `app.use(notFound)` lagao (`"*"` path mat do)
  - [x] Postman mein `GET /api/abc` se check karo
- [x] `errorHandler.js`: `(err, req, res, next)`, `console.error` aur sahi status. Mongo ki `11000` error ko `409` banao

### 8. Baaki routes

- [ ] `GET /api/auth/me`, auth middleware ke saath
- [ ] `POST /api/auth/logout`, jo cookie clear kare
- [ ] `GET /api/users` ko auth middleware ke peeche rakho

## Frontend (React + RTK Query)

- [ ] `fetchBaseQuery` mein `credentials: "include"`
- [ ] `createApi` mein `tagTypes: ["User"]`
- [ ] `login` aur `register` mutations mein `invalidatesTags: ["User"]`
- [ ] `getMe` query mein `providesTags: ["User"]`, koi id nahi bhejni
- [ ] Store mein api ka reducer aur middleware, dono
- [ ] Forms: success par dashboard, error par backend ka message
- [ ] `ProtectedRoute`: data aa raha ho to spinner, user na mile to login, mile to page
- [ ] Spinner `isFetching` se dikhao, sirf `isLoading` se nahi
- [ ] User ka data jahan chahiye `useGetMeQuery()` bulao, alag slice nahi
- [ ] Theme, language, sidebar ke liye Redux slice ya `useState`

## Folder structure

```
backend/
├── src/
│   ├── app.js        → app banakar export, listen nahi
│   ├── server.js     → DB connect aur app.listen
│   ├── models/  controllers/  routes/  middlewares/  utils/
├── tests/
│   ├── setup.js      → test DB jodna, saaf karna, band karna
│   └── auth.test.js
└── package.json
```

- [ ] Files ko `src/` mein le jao, `server.js` ko `app.js` aur `server.js` mein baanto
- [ ] `package.json` mein `main`, `start` aur `dev` ko `src/server.js` pe karo

## Testing

- [ ] `jest`, `supertest` aur `eslint` install karo, ESLint config banao
- [ ] Scripts: `"lint": "eslint ."` aur `"check": "npm run lint && npm test"`
- [ ] `import/export` ke liye test script: `"test": "node --experimental-vm-modules node_modules/jest/bin/jest.js --runInBand"`
- [ ] `setup.js` ko Jest config ke `setupFilesAfterEnv` mein daalo
- [ ] `setup.js` mein nakli `JWT_SECRET` do
- [ ] Test ke liye alag database rakho. `setup.js` data saaf karta hai, asli `MONGO_URI` kabhi mat do

### auth.test.js ke cases

| Done | API | Case | Status |
|---|---|---|---|
| [ ] | Register | sahi data | 201, response mein password nahi |
| [ ] | Register | khaali field | 400 |
| [ ] | Register | wahi email dobara | 409 |
| [ ] | Login | sahi data | 200, cookie mile |
| [ ] | Login | khaali field | 400 |
| [ ] | Login | galat password ya email | 401, dono mein ek hi message |
| [ ] | Me | cookie ke saath | 200 |
| [ ] | Me | bina cookie | 401 |
| [ ] | Logout | logout ke baad me | 401 |

Cookie wale tests mein `request.agent(app)` lagao, wo cookie khud sambhalta hai.

## Har feature ka SOP

1. Nayi branch: `git checkout -b feature/login`
2. Feature banao
3. Uske tests likho
4. `npm run check` chalao
5. Sab pass ho to commit aur push
6. GitHub par pull request kholo
7. GitHub Actions se lint aur test har PR par apne aap chalao (test ke liye workflow mein MongoDB service chahiye)
8. Review karke `main` mein merge karo
9. Build aur deploy
10. Live site par register, login, logout ek baar khud dekh lo

## Server par daalne se pehle

- [ ] `.env` `.gitignore` mein ho, values server ki `.env` mein daalo
- [ ] `NODE_ENV=production`, taaki cookie ka `secure` `true` ho jaye. Site `https` par honi chahiye

| Frontend aur backend | CORS | Cookie |
|---|---|---|
| Ek hi origin | zaroorat nahi | `sameSite: "lax"` |
| Ek domain ke alag subdomain | chahiye | `sameSite: "lax"` chalega |
| Bilkul alag domain | chahiye | `sameSite: "none"` aur `secure: true` |

## Dhyan rahe

- `login` mein `email` aur `password` ka string check rehne do.
- Purane users (jaise Test User) ka password nahi hai, unhe delete karke dobara banana padega.
- Signup form mein `contactNumber` field abhi nahi hai, jabki backend use maangta hai.

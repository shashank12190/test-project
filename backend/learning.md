# Middlewares seekhte hue banana

Code khud likho. Har section ke baad check karo, phir `[x]` lagao.

## 0. Pehle samjho: middleware kya hai

- [x] 0.1 `(req, res, next)` teeno ka kaam apne shabdon mein likho
- [x] 0.2 `server.js` mein temporary logger likho: `console.log(req.method, req.url)`, phir `next()`
- [x] 0.3 `next()` hata ke request bhejo, dekho kya hota hai, phir wapas lagao
- [x] 0.4 Logger ko routes ke upar aur neeche rakh ke farak dekho, phir hata do

## 1. `notFound`

- [x] 1.1 `middlewares/notFound.js` banao
- [x] 1.2 `404` ke saath JSON bhejo, message mein method aur URL ho
- [x] 1.3 `server.js` mein routes ke baad `app.use(notFound)` lagao
- [x] 1.4 Check: `GET /api/abc` pe `404`

**Socho:** ise routes ke upar rakh do to kya hoga?

## 2. `errorHandler`

- [x] 2.1 `middlewares/errorHandler.js` mein `(err, req, res, next)`, chaaron zaroori
- [x] 2.2 `console.error(err)` karo
- [x] 2.3 `err.status` ho to wahi, warna `500`. `500` pe andar ka message mat bhejo
- [x] 2.4 `err.code === 11000` ko `409` banao
- [x] 2.5 `notFound` ke bhi baad `app.use(errorHandler)`
- [x] 2.6 Check: `POST /api/login` pe `{bad` bhejo, JSON mein `400`

**Socho:** Express 5 mein `async` function ka error yahan tak bina `try/catch` ke kaise pahunchta hai?

## 3. `protect` (`authMiddleware.js`), jab zaroorat ho

- [ ] 3.1 `server.js` mein routes se pehle `cookieParser()` lagao
- [ ] 3.2 `req.cookies.token` padho, na ho to `401`
- [ ] 3.3 `jwt.verify` ko `try/catch` mein rakho, galat token pe `401`
- [ ] 3.4 `User.findById` se user lao, na mile to `401`
- [ ] 3.5 `req.user = user`, phir `next()`
- [ ] 3.6 Ek protected route (`GET /api/users`) pe lagao
- [ ] 3.7 Check: login ke bina `401`, login ke baad `200`

**Socho:** `401` bhejte waqt `return` kyun zaroori hai?

Postman se check karne ke liye server `npm run dev` se chalao.

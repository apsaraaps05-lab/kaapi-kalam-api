# Kaapi Kalam Backend

Node.js, Express and MongoDB (Mongoose) API for the Kaapi Kalam cafe website.

- `GET /` and `GET /health`: status checks
- `POST /api/contact`: saves `{ name, email, reason, message }` in MongoDB

Set the `MONGODB_URI` environment variable, then run `npm install` and `npm start`.

# MediSlot Clinic Appointment Booking System

Full-stack MERN clinic appointment booking platform built for **ITUE301 (AWDF) Practical Examination — Set B**.

## Project Structure

- `/frontend` — React + Vite SPA (`LoginPage`, `BookAppointmentPage`, `MyAppointmentsPage`, lazy-loaded `DoctorPanel`)
- `/backend` — Express.js REST API (`/api/v1/*`), Mongoose models, JWT auth, `node-cache`, and `EventEmitter` background reminder listener

---

## MongoDB Setup

1. Ensure MongoDB is running locally on `127.0.0.1:27017` (e.g., `mongod --config /opt/homebrew/etc/mongod.conf` or `brew services start mongodb-community`).
2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI`, `JWT_SECRET`, and `PORT`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/medislot
   JWT_SECRET=your_jwt_secret
   PORT=5001
   ```
3. Seed sample doctors (including one with `isAvailable: false`) and a doctor user (`doctor@medislot.com` / `password123`):
   ```bash
   cd backend
   npm run seed
   ```

## Backend Run Instructions

```bash
cd backend
npm install
npm start        # or: node server.js
```
The API listens on `http://localhost:5001` (port 5001 avoids macOS AirPlay Receiver on 5000).

## Frontend Run Instructions

Copy `frontend/.env.example` to `frontend/.env` (`VITE_API_URL=http://localhost:5001`), then run:

```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Task 2: Lazy Loading Bundle Size Comparison

Measured with `npm run build` (`vite build`) in `/frontend`:

| Build State | Main JS Bundle (`index-*.js`) | Main Gzip | Separate Lazy Chunk |
| --- | --- | --- | --- |
| Before lazy loading | 269.54 kB | 85.38 kB | None |
| After lazy loading (`React.lazy` + `Suspense`) | 271.24 kB | 86.03 kB | `DoctorPanel-BkJynzis.js` (`0.47 kB`, `0.31 kB` gzip) |

`DoctorPanel` is emitted as its own chunk and downloaded only when a user with role `doctor` navigates to `/doctor`.

---

## Task 3: Richardson Maturity Model

**Level Reached: Level 2 (HTTP Verbs & Status Codes)**

The API exposes distinct resource URIs (`/api/v1/doctors`, `/api/v1/appointments`, `/api/v1/appointments/:id/cancel`) and uses semantic HTTP methods (`GET`, `POST`, `PATCH`) together with standard status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`). It does not reach Level 3 because responses do not embed HATEOAS hypermedia links for state transitions.

---

## Task 5(b): `GET /api/v1/doctors` Cache Response Times

Measured locally against `http://localhost:5001/api/v1/doctors` (with `X-Cache: MISS` vs `X-Cache: HIT`):

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| 1 | 1.83 | 0.46 |
| 2 | 1.16 | 0.44 |
| 3 | 1.61 | 0.46 |
| **Average** | **1.53 ms** | **0.45 ms** |

**Interpretation:** Serving the doctor list from in-memory `node-cache` (`0.45 ms` average) is over 3× faster than querying MongoDB on a cache miss (`1.53 ms` average) because it eliminates database round-trips and BSON deserialization.

---

## Task 5(d): Scaling Analysis (3 Instances Behind a Load Balancer)

Running 3 backend instances breaks statelessness in three places: (1) `node-cache` is local to each process, so invalidating on Instance A leaves stale doctor availability on Instances B and C until TTL expiry — replace it with a shared **Redis** cache; (2) the in-process `EventEmitter` loses pending 2-second reminders if an instance restarts and cannot distribute work across instances — replace it with a durable **message broker/queue** (e.g., BullMQ on Redis or RabbitMQ); (3) the application-level `findOne` slot-clash check has a TOCTOU race condition when two patients hit different instances simultaneously — enforce uniqueness atomically in MongoDB with a **partial unique index** on `{ doctorId: 1, date: 1, timeSlot: 1 }` where `status: { $ne: 'cancelled' }`.

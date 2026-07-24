# Flock Energy — Urja Meter Ops API

A clean REST API wrapper around the legacy **Urja Meter Ops** portal.

This project was built as part of the Flock Energy Engineering Take-Home Assignment.

Instead of requiring users to manually navigate the legacy web application, this service exposes a modern REST API that automatically authenticates with the portal, retrieves data from its internal endpoints, and returns clean JSON responses.

---

# Features

- Automatic login to Urja Meter Ops
- Session cookie management
- Auto re-authentication
- Clean REST API
- OpenAPI (Swagger) documentation
- JSON responses
- Modular architecture
- Error handling

---

# Tech Stack

- Node.js
- Express.js
- Axios
- axios-cookiejar-support
- Tough Cookie
- Swagger UI
- Swagger JSDoc

---

# Project Structure

```
flock-energy-api/

│
├── src/
│
├── client/
│   └── urjaClient.js
│
├── controllers/
│   └── meterController.js
│
├── routes/
│   └── meterRoutes.js
│
├── services/
│   └── meterService.js
│
├── middleware/
│   └── auth.js
│
├── utils/
│   └── parser.js
│
├── swagger/
│   └── swagger.js
│
├── config/
│   └── env.js
│
├── app.js
├── server.js
├── openapi.json
├── PROTOCOL.md
├── README.md
├── .env
└── package.json
```

---

# Installation

Clone the repository

```bash
git clone https://github.com/creatorpriya/Flock-Energy-assignment

cd flock-energy-api
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=3000

BASE_URL=https://urja-ops.flockenergy.tech

EMAIL=operator@urja.local

PASSWORD=urja-ops-2026
```

Run the server

```bash
npm run dev
```

or

```bash
npm start
```

Server starts at

```
http://localhost:3000
```

---

# API Documentation

Swagger UI

```
http://localhost:3000/docs
```

OpenAPI JSON

```
http://localhost:3000/openapi.json
```

---

# Available Endpoints

## Get all meters

```
GET /api/v1/meters
```

Example

```
GET /api/v1/meters?page=1
```

---

## Get meter details

```
GET /api/v1/meters/{meterId}
```

Example

```
GET /api/v1/meters/J100000
```

---

## Get energy readings

```
GET /api/v1/meters/{meterId}/energy
```

Example

```
GET /api/v1/meters/J100000/energy
```

---

## Get geo location

```
GET /api/v1/meters/{meterId}/geo
```

Example

```
GET /api/v1/meters/J100000/geo
```

---

# Sample Response

### GET /api/v1/meters/J100000

```json
{
  "meterId": "J100000",
  "details": {
    "serialNo": "SE33962",
    "make": "HPL",
    "phaseType": "single",
    "installationStatus": "Decommissioned",
    "installationType": "Whole Current"
  },
  "hierarchy": {
    "zone": "Jaipur Zone 1 (Z-01)",
    "circle": "Circle 1 (C-01)",
    "division": "Division 1 (D-01)",
    "subdivision": "Subdivision 1 (SD-01)",
    "subStation": "Substation 1 (SS-01)",
    "feeder": "Feeder 1 (F-001)",
    "dt": "Malviya Nagar DT 1 (DT-001)"
  }
}
```

---

# Architecture

```
                Client

                   │

                   ▼

            Express REST API

                   │

                   ▼

          Service Layer

                   │

                   ▼

         Urja Portal Client

                   │

                   ▼

     Urja Meter Ops Portal
```

---

# Authentication Flow

1. Login using POST `/login`
2. Session cookie stored automatically
3. Cookie reused for every request
4. Session automatically refreshed when expired

---

# Design Decisions

Instead of scraping HTML pages, the service consumes the portal's internal JSON endpoints.

Reasons:

- Faster
- Cleaner
- Less fragile
- Easier to maintain
- Better structured data

The API is separated into multiple layers:

- Client Layer
- Service Layer
- Controller Layer
- Routes

This keeps responsibilities isolated and improves maintainability.

---

# Assumptions

- Internal JSON endpoints are considered stable.
- The portal continues to use cookie-based authentication.
- Meter IDs are unique.
- The portal remains read-only.

---

# Trade-offs

### Chosen

- Internal JSON APIs instead of HTML scraping.
- Automatic login instead of exposing login endpoints.
- Cookie session persistence.

### Not Implemented

- Local caching
- Rate limiting
- Retry backoff
- Bulk export
- Network hierarchy reconstruction
- Advanced search
- Unit tests

These were intentionally left out to focus on the core API wrapper.

---

# Future Improvements

Given additional time, I would implement:

- Redis caching
- Session pooling
- Retry strategy with exponential backoff
- Full network hierarchy reconstruction
- Bulk data synchronization
- Filtering & search
- Unit tests
- Docker support
- CI/CD pipeline
- Logging with Winston/Pino
- Monitoring and metrics

---

# Error Handling

Standard error response

```json
{
  "success": false,
  "message": "Route not found"
}
```

---

# Related Documents

- `PROTOCOL.md` — Portal discovery and protocol documentation
- `openapi.json` — OpenAPI 3 specification

---
# Screenshots

## Home

![Home](docs/01-home.png)

---

## Swagger UI

![Swagger](docs/02-swagger.png)

---

## Meter List

![Meters](docs/03-meters-api.png)

---

## Meter Details

![Details](docs/04-meter-detail.png)

---

## Energy API

![Energy](docs/05-energy-api.png)

---

## Geo API

![Geo](docs/06-geo-api.png)

---

## Network Inspection

![Network](docs/07-network-inspection.png)

---

## Project Structure

![Structure](docs/08-project-structure.png)

---

## Running Server

![Server](docs/09-terminal-running.png)

# Author

**Priya Kumari**

Software Engineer

GitHub:

https://github.com/creatorpriya

LinkedIn:

https://linkedin.com/in/priya-kumari-470056222

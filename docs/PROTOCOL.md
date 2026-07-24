# PROTOCOL.md

# Urja Meter Ops Protocol Discovery

## Overview

This document describes the behaviour of the **Urja Meter Ops** portal based on manual investigation using Chrome Developer Tools (Network tab). The goal was to understand how the application communicates with the backend and identify the internal endpoints required to build a clean REST API wrapper.

The application is a **SvelteKit** web application that uses **cookie-based session authentication**. Although users navigate HTML pages, most business data is retrieved from internal JSON endpoints after authentication. Therefore, this project consumes those JSON endpoints instead of scraping HTML, resulting in a simpler and more reliable integration.

---

# Authentication

## Login Endpoint

**Request**

* **Method:** `POST`
* **Endpoint:** `/login`
* **Content-Type:** `application/x-www-form-urlencoded`

### Request Parameters

| Parameter | Type   | Example                                           |
| --------- | ------ | ------------------------------------------------- |
| email     | string | [operator@urja.local](mailto:operator@urja.local) |
| password  | string | urja-ops-2026                                     |

Example request body:

```text
email=operator@urja.local
password=urja-ops-2026
```

### Response

Although the HTTP response status is **200 OK**, the response body instructs the client to redirect.

```json
{
  "type": "redirect",
  "status": 303,
  "location": "/meters"
}
```

---

# Session Management

Authentication is maintained using a secure session cookie.

**Cookie**

```text
__Secure-better-auth.session_token
```

### Cookie Attributes

| Attribute | Value        |
| --------- | ------------ |
| HttpOnly  | Yes          |
| Secure    | Yes          |
| SameSite  | Lax          |
| Max-Age   | 3600 seconds |

### Observations

* Authentication is session-based.
* No JWT or Bearer token is used.
* The browser automatically includes the session cookie in subsequent requests.
* Sessions expire after approximately one hour.

---

# Request Characteristics

The login request contains the following notable headers:

* `Content-Type: application/x-www-form-urlencoded`
* `Accept: application/json`
* `x-sveltekit-action: true`

These headers indicate that the application uses **SvelteKit server actions** for authentication.

---

# Redirect Flow

Successful authentication follows this sequence:

```text
POST /login
        │
        ▼
200 OK

{
  "type": "redirect",
  "status": 303,
  "location": "/meters"
}

        │
        ▼

GET /meters
```

---

# Internal Endpoints

## 1. Meter Search

### Endpoint

```text
GET /portal/meters/search
```

### Example

```text
GET /portal/meters/search?q=&page=1
```

### Purpose

Returns a paginated list of smart meters.

### Sample Response

```json
{
  "data": [
    {
      "meterId": "J100000",
      "serialNo": "SE33962",
      "make": "HPL",
      "phaseType": "single",
      "installStatus": "Decommissioned",
      "dtCode": "DT-001"
    }
  ],
  "total": 403,
  "page": 1,
  "pageSize": 20
}
```

### Fields

* meterId
* serialNo
* make
* phaseType
* installStatus
* dtCode

### Observations

* Supports pagination using the `page` query parameter.
* Returns structured JSON.
* No HTML parsing is required.

---

## 2. Meter Details

### Browser Route

```text
GET /meters/{meterId}
```

This endpoint returns an HTML page used to render the user interface.

### Actual Data Endpoint

```text
GET /meters/{meterId}/__data.json
```

### Example

```text
GET /meters/J100000/__data.json
```

### Purpose

Returns detailed information for a specific meter together with its hierarchy.

### Available Data

Meter Details

* Meter ID
* Serial Number
* Make
* Phase Type
* Installation Status
* Installation Type

Network Hierarchy

* Zone
* Circle
* Division
* Subdivision
* Sub Station
* Feeder
* Distribution Transformer (DT)

### Observations

The HTML page itself contains very little business data. The frontend loads the actual information from the `__data.json` endpoint.

---

## 3. Energy Endpoint

### Endpoint

```text
GET /portal/meters/{meterId}/energy
```

### Example

```text
GET /portal/meters/J100000/energy
```

### Purpose

Returns historical energy readings for a smart meter.

### Sample Response

```json
{
  "data": [
    {
      "timestamp": "24/06/2026 10:00",
      "kwh": "48447.61",
      "kvah": "52323.42",
      "voltR": "231"
    }
  ]
}
```

### Fields

| Field     | Description            |
| --------- | ---------------------- |
| timestamp | Reading timestamp      |
| kwh       | Active Energy (kWh)    |
| kvah      | Apparent Energy (kVAh) |
| voltR     | R Phase Voltage        |

### Observations

* Data is returned in approximately 30-minute intervals.
* Numeric values are returned as strings.
* The API wrapper should normalize these values into numeric types.

---

## 4. Geo Location Endpoint

### Endpoint

```text
GET /portal/meters/{meterId}/geo
```

### Example

```text
GET /portal/meters/J100000/geo
```

### Purpose

Returns the geographical coordinates of the meter.

### Sample Response

```json
{
  "data": {
    "latitude": "26.938961002479868",
    "longitude": "75.83095696146852"
  }
}
```

### Observations

* Coordinates are returned as strings.
* The API wrapper should convert latitude and longitude into floating-point numbers.

---

# Technology Observations

The application appears to be built using **SvelteKit**.

Evidence includes:

* `x-sveltekit-action` request header
* `x-sveltekit-page` response header
* `__data.json` page data endpoints
* JavaScript bundle structure generated by SvelteKit

---

# Data Flow

```text
Client
   │
   ▼
POST /login
   │
   ▼
Session Cookie
   │
   ▼
GET /portal/meters/search
   │
   ▼
Meter List
   │
   ▼
GET /meters/{id}/__data.json
   │
   ▼
Meter Details + Hierarchy
   │
   ├──────────────► GET /portal/meters/{id}/energy
   │                      │
   │                      ▼
   │               Energy Readings
   │
   └──────────────► GET /portal/meters/{id}/geo
                          │
                          ▼
                   Latitude / Longitude
```

---

# Design Decisions

Instead of scraping HTML pages, the API wrapper directly consumes the internal JSON endpoints because they:

* Return structured machine-readable data.
* Reduce parsing complexity.
* Improve performance.
* Are less fragile than HTML parsing.
* Produce cleaner and more maintainable code.

HTML pages are used only for rendering the frontend and are not required to retrieve the underlying business data.

---

# Known Limitations

The following behaviours were not fully explored during the investigation:

* Session expiration and automatic re-authentication.
* Rate limiting behaviour.
* Error responses for invalid meter IDs.
* Complete network hierarchy traversal.
* Bulk data export mechanisms (if available).

These areas would be investigated further in a production implementation.

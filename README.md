# ShipIn – QA Automation Assignment

Author: **Nitin Mahore**

---

## What this project is

This project is for the **ShipIn QA Automation Engineer assignment**.

It includes:

* UI Automation using Playwright + TypeScript
* PostgreSQL Database CRUD
* gRPC client (Bonus task)

The goal is to show **test automation + backend testing skills**.

---

## How to Set Up

### 1. Install packages

```
npm install
```

### 2. Install Playwright browsers

```
npx playwright install
```

---

## UI Automation

### Website

[https://www.automationexercise.com/](https://www.automationexercise.com/)

### What the test does

* Open website
* Search product
* Add to cart
* Open cart
* Check cart

### Run test

```
npm run test:e2e
```

Run with browser visible:

```
npm run test:e2e -- --headed
```

Code is in:

```
src/pages
src/tests
```

---

## Database Task (PostgreSQL)

Connection string format:

```
postgresql://postgres:mypassword@localhost:5432/mydatabase
```

Set it:

```
export DB_CONN=postgresql://postgres:mypassword@localhost:5432/mydatabase
```

CRUD code:

```
src/db/db.ts
```

Run test script:

```
npx ts-node src/db/test-db.ts
```

This will:

* create user
* read user
* update user
* delete user

---

## gRPC Bonus Task

Endpoint used:
[https://grpcb.in/](https://grpcb.in/)

Files:

```
src/grpc/sample.proto
src/grpc/test-grpc.ts
```

Run:

```
npx ts-node src/grpc/test-grpc.ts
```

---

## Project Structure

```
src
 ├─ pages   → Page Objects
 ├─ tests   → UI Tests
 ├─ db      → DB CRUD
 └─ grpc    → API Bonus
```

---

## Requirements

* Node.js
* PostgreSQL
* Internet connection

---

## My Approach (Very Short)

* Used **Page Object Model** to keep UI code clean
* Database and API are separate
* Code is simple and easy to extend

---

## Contact

📧 **[nitinmahore16@gmail.com](mailto:nitinmahore16@gmail.com)**

or
✅ make it more professional for interview impression

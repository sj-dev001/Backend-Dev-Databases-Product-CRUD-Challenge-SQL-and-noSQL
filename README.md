# Product CRUD — SQL & NoSQL

A Node.js API that implements full CRUD operations for a **Product** resource using both **MongoDB (Mongoose)** and **MySQL (mysql2)** under the same server.

---

## Features

- Create, Read, Update, Delete products via REST endpoints
- MongoDB controller (`/nosql/products`) using Mongoose
- MySQL controller (`/sql/products`) using parameterized mysql2 queries
- Consistent API design across both databases

---

## Tech Stack

- **Runtime:** Node.js, Express
- **NoSQL:** MongoDB, Mongoose
- **SQL:** MySQL, mysql2

---

## Product Schema

| Field    | Type    | Required | Default |
| -------- | ------- | -------- | ------- |
| name     | String  | Yes      | —       |
| price    | Number  | Yes      | —       |
| category | String  | No       | ""      |
| inStock  | Boolean | No       | true    |

---

## Setup

### 1. Clone and install

```bash
npm install
```

### 2. Environment variables

Create a `.env` file in the root:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/productdb
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=yourpassword
MYSQL_DATABASE=productdb
```

### 3. Database setup

**MongoDB** — Make sure `mongod` is running locally (or point `MONGO_URI` to your Atlas cluster).

**MySQL** — Run the schema file to create the database and table:

```bash
mysql -u root -p < sql/schema.sql
```

### 4. Start the server

```bash
npm start
# or
npm run dev
```

Server runs on `http://localhost:5000`.

---

## API Endpoints

### NoSQL (MongoDB) — prefix `/nosql`

| Method   | Endpoint            | Description     |
| -------- | ------------------- | --------------- |
| `POST`   | `/nosql/products`   | Create product  |
| `GET`    | `/nosql/products`   | Get all         |
| `GET`    | `/nosql/products/:id` | Get by id     |
| `PUT`    | `/nosql/products/:id` | Update        |
| `DELETE` | `/nosql/products/:id` | Delete        |

### SQL (MySQL) — prefix `/sql`

| Method   | Endpoint            | Description     |
| -------- | ------------------- | --------------- |
| `POST`   | `/sql/products`     | Create product  |
| `GET`    | `/sql/products`     | Get all         |
| `GET`    | `/sql/products/:id` | Get by id       |
| `PUT`    | `/sql/products/:id` | Update          |
| `DELETE` | `/sql/products/:id` | Delete          |

### Example request body

```json
{
  "name": "Laptop",
  "price": 999.99,
  "category": "Electronics",
  "inStock": true
}
```

---

## Folder Structure

```
├── config/
│   ├── db.js              # MongoDB connection
│   └── mysql.js           # MySQL connection pool
├── controllers/
│   ├── NoSQLcontroller.js  # MongoDB CRUD logic
│   └── SQLcontroller.js    # MySQL CRUD logic
├── models/
│   └── Product.js         # Mongoose Product schema
├── routes/
│   ├── nosqlRoutes.js
│   └── sqlRoutes.js
├── sql/
│   └── schema.sql         # MySQL table DDL
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

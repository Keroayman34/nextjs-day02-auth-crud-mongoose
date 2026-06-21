# Next.js Day 02 - Authentication, CRUD & MongoDB

A practical Next.js App Router project built as part of the ITI Next.js course.

The project demonstrates modern Next.js development concepts including Authentication, CRUD Operations, MongoDB Integration, Mongoose Models, Server Components, Error Handling, and Session-Based Authorization.

---

## Features

### Authentication

* NextAuth Authentication
* GitHub Provider
* Google Provider
* Discord Provider
* Sign In
* Sign Out
* Session Management

### Authorization

#### Guest User

* View Products
* View Product Details
* Display First 3 Products Only
* No Create / Update / Delete Permissions

#### Authenticated User

* View All Products
* Create Products
* Update Products
* Delete Products

### Product Management

* Create Product
* Read Products
* Read Product Details
* Update Product
* Delete Product

### MongoDB & Mongoose

* MongoDB Database
* Mongoose ODM
* Product Schema
* Database Connection Management

### Next.js Features

* App Router
* Server Components
* Dynamic Routes
* Route-Based Navigation
* Custom Error Handling
* Custom Not Found Page
* Reusable Components

---

## Tech Stack

### Frontend

* Next.js 15
* React
* JavaScript
* CSS Modules

### Backend

* Next.js Route Handlers
* MongoDB
* Mongoose

### Authentication

* NextAuth.js

---

## Project Structure

```bash
app/
│
├── page.js
│
├── products/
│   ├── page.js
│   ├── create/
│   │   └── page.js
│   ├── [id]/
│   │   └── page.js
│   └── edit/
│       └── [id]/
│           └── page.js
│
├── error.js
├── not-found.js
├── layout.js
│
components/
│
├── Navbar
├── ProductCard
├── ProductForm
├── AuthButtons
│
lib/
│
├── mongodb.js
│
models/
│
├── Product.js
│
actions/
│
└── Product Actions
```

---

## Product Schema

```javascript
{
  title: String,
  description: String,
  price: Number,
  brand: String,
  image: String
}
```

---

## Environment Variables

Create a `.env.local` file in the project root.

```env
MONGODB_URI=your_mongodb_connection_string

NEXTAUTH_URL=http://localhost:3000

NEXTAUTH_SECRET=your_secret_key

GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

DISCORD_CLIENT_ID=your_discord_client_id
DISCORD_CLIENT_SECRET=your_discord_client_secret
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project:

```bash
cd nextjs-day02-lab
```

Install dependencies:

```bash
npm install
```

---

## Running the Project

Development Mode:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Production Build:

```bash
npm run build
npm start
```

---

## Available Functionality

### Public Access

* View Products
* View Product Details

### Protected Access

Requires Authentication:

* Create Product
* Edit Product
* Delete Product
* View All Products

---

## Authentication Providers

Supported Providers:

* GitHub
* Google
* Discord

---

## Learning Outcomes

This project demonstrates understanding of:

* Next.js App Router
* Dynamic Routing
* Authentication with NextAuth
* Session Management
* Authorization
* CRUD Operations
* MongoDB Integration
* Mongoose Models
* Server Components
* Error Boundaries
* Custom Not Found Pages
* Reusable Components Architecture

---

## Course Information

ITI Next.js Course

Day 02 Lab

Topics Covered:

* App Router
* Authentication
* CRUD Operations
* MongoDB
* Mongoose
* Session Handling
* Error Handling
* Dynamic Routes

---

## Author

Kerolles Ayman

Front-End Developer | React.js | Next.js | Node.js

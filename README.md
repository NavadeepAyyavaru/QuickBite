# 🍔 QuickBite - Full-Stack Food Delivery Application

A comprehensive, state-of-the-art full-stack food delivery application built using a **React + Vite** frontend and a **Spring Boot** backend, secured with **JWT (JSON Web Tokens)** and backed by a relational SQL database.

This project showcases a clean architecture, robust security, real-time cart operations, orders tracking, and a fully featured **Admin Dashboard** to manage restaurants, menus, and orders.

---

## 🌟 Key Features

### 👤 Customer Experience
* **Secure JWT Authentication**: Register and login securely. Passwords are encrypted on the backend, and clients are authenticated using signed JWT tokens stored securely.
* **Restaurant Discovery**: Browse a dynamically curated list of restaurants with descriptions, tags, and average delivery times.
* **Menu Exploration**: Dive into restaurant menus, featuring categorizations, detailed descriptions, pricing, and visual cues.
* **Dynamic Shopping Cart**: Seamlessly add, remove, or modify items in real-time. Cart state is managed globally and persistently.
* **Checkout & Order tracking**: Place orders and view historical order tracking with statuses (Pending, Preparing, Out for Delivery, Delivered).

### 👑 Admin Management
* **Admin Dashboard**: Comprehensive administration portal to control the platform.
* **Restaurant Management**: Create, update, or decommission restaurant listings.
* **Menu Item Management**: Add new dishes, set prices, write descriptions, and update availability dynamically.
* **Order Orchestration**: Monitor all platform orders and update execution states in real-time.

---

## 📐 Architecture & Tech Stack

```mermaid
graph LR
    subgraph Frontend [React Client]
        A[Vite App] --> B[React Components]
        B --> C[Context API: Auth & Cart]
        C --> D[Axios Clients with JWT Interceptors]
    end
    
    subgraph Backend [Spring Boot REST API]
        D --> E[Security: JwtAuthFilter]
        E --> F[Controllers: REST Endpoints]
        F --> G[Services: Business Logic]
        G --> H[Repositories: Spring Data JPA]
    end
    
    subgraph Database [Relational SQL DB]
        H --> I[(PostgreSQL / MySQL)]
    end
```

### Frontend UI
* **Core**: React 18, Vite (for blazing fast build times & Hot Module Replacement)
* **Routing**: React Router DOM (protected client-side routing)
* **State Management**: React Context API (global, decoupled state for Authentication and Cart)
* **Styling**: Modern, responsive Custom CSS with CSS variables, rich animations, glassmorphism, and dynamic hover states
* **HTTP Client**: Axios (configured with interceptors to automatically attach bearer tokens to requests)

### Backend Service
* **Framework**: Spring Boot 3.x
* **Security**: Spring Security 6 (Stateless Session management, customized Cors validation, and custom Filter Chains)
* **Authentication**: JSON Web Tokens (JWT) with signature validation, claims decoding, and security context injection
* **ORM / Persistence**: Spring Data JPA / Hibernate (optimized transaction management and query mapping)
* **Build Tool**: Maven

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** (v18 or higher) & **npm**
* **Java Development Kit (JDK)** (v17 or higher)
* **Maven** (packaged wrapper included)
* **Relational Database** (PostgreSQL or MySQL)

---

### 1. Database Setup
1. Create a database named `food_delivery_db` in your relational database client.
2. Initialize the schema and populate seed data by executing the included [seed.sql](file:///e:/Food%20Delivery%20App/seed.sql) script:
   ```sql
   -- Run in your database client (e.g. pgAdmin, MySQL Workbench, DBeaver)
   \i seed.sql
   ```

---

### 2. Backend Installation & Setup
1. Navigate to the backend directory:
   ```bash
   cd "Spring Boot/demo"
   ```
2. Configure the database connection in `src/main/resources/application.properties` (or `application.yml`):
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/food_delivery_db
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   
   # JWT Configuration
   jwt.secret=your_super_secret_signing_key_that_is_at_least_256_bits_long
   jwt.expiration=86400000
   ```
3. Run the Spring Boot application using the Maven wrapper:
   ```bash
   # Windows
   mvnw.cmd spring-boot:run
   
   # macOS/Linux
   ./mvnw spring-boot:run
   ```
The backend server will start on `http://localhost:8080`.

---

### 3. Frontend Installation & Setup
1. Navigate to the frontend directory:
   ```bash
   cd "Frontend UI/food_delivery"
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Verify or create the `.env` file in the frontend root:
   ```env
   VITE_API_URL=http://localhost:8080/api
   ```
4. Start the Vite local development server:
   ```bash
   npm run dev
   ```
The client application will start on `http://localhost:5173`. Open your browser and navigate to this address.

---

## 📂 Project Structure

```
Food Delivery App/
├── .gitignore                      # Centralized Git ignore rules
├── README.md                       # Comprehensive project documentation
├── seed.sql                        # Database schema & initial seed data
│
├── Frontend UI/
│   └── food_delivery/              # Vite + React Client App
│       ├── src/
│       │   ├── api/                # Axios instances & API modules
│       │   ├── components/         # Reusable UI components (Navbar, Cards, etc.)
│       │   ├── context/            # AuthContext & CartContext
│       │   ├── pages/              # Page view components (AdminDashboard, CartPage, etc.)
│       │   └── index.css           # Global custom design system styling
│       └── package.json
│
└── Spring Boot/
    └── demo/                       # Maven + Spring Boot Backend Service
        ├── src/main/java/com/mystartup/demo/
        │   ├── Controller/         # REST API endpoints
        │   ├── Exceptions/         # Centralized error & global exception handlers
        │   ├── Model/              # Database entities (User, Order, Restaurant, etc.)
        │   ├── Repository/         # Spring Data JPA database connectors
        │   ├── Security/           # JWT, Filters, & Web Security configurations
        │   └── Service/            # Business logic layers & interfaces
        └── pom.xml                 # Maven dependency & plugin configs
```

---

## 🔒 Security Implementations

* **Password Hashing**: User credentials are encrypted using industry-standard hashing algorithms during registration.
* **Stateless REST**: Session states are completely decoupled from the server. The server relies on stateless verification of signed client tokens.
* **CORS Policies**: Explicitly configured cross-origin resource permissions, allowing the client interface (`http://localhost:5173`) to communicate securely with the backend API.
* **Role-Based Access Control (RBAC)**: Enforces access restrictions. Standard user routes are open to authenticated customers, whereas dashboard endpoints require verified administrative roles.

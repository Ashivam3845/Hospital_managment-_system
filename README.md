# Bharat Health - Hospital Management System (HMS)

Bharat Health is a comprehensive, modern **Hospital Management System** built with a robust **Spring Boot Microservices Architecture** on the backend and a dynamic **React (TypeScript)** frontend. It simplifies hospital operations by providing dedicated portals and features for Admins, Doctors, and Patients.

## 🚀 Features

### 👤 User Roles
- **Admin**: Manage doctors, patients, pharmacy inventory, and overall hospital sales metrics.
- **Doctor**: Manage daily schedules, view patient medical history, write prescriptions, and monitor disease trends.
- **Patient**: Book appointments, view past visits, access prescriptions, and manage health profiles.

### 🏥 Core Modules
- **Appointment Management**: Seamless booking, tracking, and cancellation of medical appointments.
- **Pharmacy & Inventory**: Complete medicine stock management, batch tracking, and sales processing.
- **Profile Management**: Dedicated medical histories and personal data management.
- **Interactive Dashboards**: Real-time metrics and charts for quick decision-making.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS & Mantine UI components
- **State Management**: Redux Toolkit & React-Redux
- **Icons**: Tabler Icons & PrimeIcons
- **Routing**: React Router DOM v7

### Backend (Microservices)
- **Framework**: Spring Boot (Java 17)
- **Service Registry**: Spring Cloud Netflix Eureka
- **API Gateway**: Spring Cloud Gateway
- **Databases**: H2 Database (File-based persistence)
- **Security**: Spring Security & JWT Token Authentication
- **Communication**: OpenFeign for Inter-Service Communication

---

## 🏗️ Architecture

The backend is composed of several independent microservices:
1. `Eureka-Server` (Port: 8761): Centralized service registry.
2. `GatewayMS` (Port: 9000): API Gateway routing requests from the frontend.
3. `UserMS` (Port: 8080): Handles Authentication, JWT generation, and User Registration.
4. `ProfileMS` (Port: 9100): Manages Doctor and Patient profiles.
5. `Appointment` (Port: 9200): Manages booking and scheduling.
6. `PharmacyMS` (Port: 9300): Manages medicines, inventory batches, and sales.
7. `media` (Port: 9400): Handles file/avatar uploads.

---

## ⚙️ Getting Started

### Prerequisites
- **Java 17** (or use the provided `jdk17` folder)
- **Maven** (or use the provided `mvnw` wrapper)
- **Node.js** (v16+)

### 1. Start the Backend Services
The microservices must be started in a specific order. Open a new terminal for each service in the `Backend/` directory and run:

```bash
# 1. Start Eureka Server First
cd Backend/Eureka-Server
./mvnw spring-boot:run

# 2. Start API Gateway
cd Backend/GatewayMS
./mvnw spring-boot:run

# 3. Start the remaining microservices
cd Backend/UserMS && ./mvnw spring-boot:run
cd Backend/ProfileMS && ./mvnw spring-boot:run
cd Backend/Appointment && ./mvnw spring-boot:run
cd Backend/PharmacyMS && ./mvnw spring-boot:run
cd Backend/media && ./mvnw spring-boot:run
```

### 2. Start the Frontend
Open a new terminal and navigate to the `Frontend/` directory:

```bash
cd Frontend
npm install
npm start
```

### 3. Seed the Database
Since the application uses local H2 databases, they start empty by default. To populate the databases with sample users, medicines, and inventory:

```bash
cd Frontend
node seed.js
```

**Seed Credentials:**
- **Admin**: `admin@hms.com` | `Admin@123`
- **Doctor**: `doctor1@hms.com` | `Doctor@123`
- **Patient**: `patient1@hms.com` | `Patient@123`

---

## 🔒 Security
- Passwords are securely hashed using **BCrypt**.
- All secure API endpoints require a **Bearer JWT Token**.
- Cross-Origin Resource Sharing (CORS) is explicitly configured at the API Gateway level to allow frontend communication from `localhost:3000`.

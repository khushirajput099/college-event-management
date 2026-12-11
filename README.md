# 🎓 CollegeEvents — Event Management System

A full-stack **College Event Management** web application built with **Angular** (Frontend), **Spring Boot** (Backend), and **MySQL** (Database).

Students can browse campus events by category, create an account or sign in, register for events (saved directly to MySQL), and view or cancel their registrations anytime.

---

## 📁 Project Structure

```text
event-management/
├── backend/events/      # Spring Boot REST API (runs on http://localhost:8080)
├── frontend/            # Angular web app (runs on http://localhost:4200)
└── README.md            # Setup & run instructions
```

---

## ✅ Prerequisites (Install Once)

Make sure these are installed on your computer:

1. **Java JDK 17 or newer** (JDK 25 is installed on this PC at `C:\Program Files\Java\jdk-25.0.2`)
2. **Apache Maven** (installed at `C:\apache-maven-3.9.12`)
3. **Node.js & npm** (v18+ recommended)
4. **MySQL Server 8.0** (running on port `3306`)

---

## 🗄️ Step 1: Set Up the MySQL Database

1. Make sure **MySQL Server** is running.
2. Open **MySQL Workbench** or **MySQL Command Line Client** and run:

```sql
CREATE DATABASE IF NOT EXISTS events_db;
```

3. Verify the database credentials in `backend/events/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/events_db
spring.datasource.username=root
spring.datasource.password=root
spring.jpa.hibernate.ddl-auto=update
```

> **Note:** If your MySQL `root` password is different, update `spring.datasource.password` in `application.properties`.  
> Tables (`registeration` and `users`) are created/updated automatically when the backend starts.

---

## ⚙️ Step 2: Start the Spring Boot Backend

Open **Terminal 1** (PowerShell) and run these commands one by one:

```powershell
cd backend\events
$env:JAVA_HOME = "C:\Program Files\Java\jdk-25.0.2"
mvn spring-boot:run
```

> **Why `$env:JAVA_HOME`?** If Windows has an older `JAVA_HOME` saved (for example `jdk-21.0.10`), setting `$env:JAVA_HOME` in PowerShell tells Maven to use the installed JDK (`jdk-25.0.2`).

Wait until you see a message like:
```text
Started DemoApplication in ... seconds
```

The backend API is now running at **`http://localhost:8080`**.

---

## 🌐 Step 3: Start the Angular Frontend

Open **Terminal 2** (a new PowerShell window — keep Terminal 1 running!) and run:

```powershell
cd frontend
npm install
npm start
```

> *(You only need `npm install` the first time or after new packages are added.)*

Wait until you see:
```text
Local:   http://localhost:4200/
```

Open your browser and go to:
👉 **`http://localhost:4200`**

---

## 🔑 Demo Login Account

You can create a brand-new account on the **Register** page, or sign in with the demo account:

- **Email:** `alice@events.com`
- **Password:** `password123`

*(You can also register for events immediately as a guest without logging in — registrations are saved to MySQL under `guest@college.edu`, or under your email if you are logged in.)*

---

## 🔌 Backend API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Create a new user account in `users` table |
| `POST` | `/api/auth/login` | Verify credentials against `users` table |
| `POST` | `/api/registrations` | Save a new event registration in `registeration` table |
| `GET` | `/api/registrations` | Get all registrations (or filter with `?studentEmail=...`) |
| `DELETE` | `/api/registrations/{id}` | Cancel/delete a registration from MySQL |

---

## 🛠️ Common Beginner Troubleshooting

- **Backend says `Access denied for user 'root'@'localhost'`:** Check your MySQL password in `backend/events/src/main/resources/application.properties`.
- **`JAVA_HOME` error when running `mvn`:** Run `$env:JAVA_HOME = "C:\Program Files\Java\jdk-25.0.2"` in the same terminal before `mvn spring-boot:run`.
- **Frontend says "Could not reach backend server":** Make sure Terminal 1 (`mvn spring-boot:run`) is still running on port `8080`.
- **Check saved rows directly in MySQL:**
  ```sql
  USE events_db;
  SELECT * FROM registeration;
  SELECT id, full_name, email, role FROM users;
  ```

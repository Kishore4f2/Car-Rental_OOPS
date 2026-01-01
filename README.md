# Car Rental System - Full Stack Web App

This project has been converted from a console-based application to a Full Stack Web Application using **Spring Boot** and **Vanilla JavaScript**.

## Project Structure

```
Car-Rental-System/
├── pom.xml                   (Maven dependencies)
├── src/
│   ├── main/
│   │   ├── java/com/example/carrental/
│   │   │   ├── CarRentalApplication.java   (Main entry point)
│   │   │   ├── controller/
│   │   │   │   └── CarRentalController.java (REST API Endpoints)
│   │   │   ├── service/
│   │   │   │   └── CarRentalService.java    (Business Logic)
│   │   │   ├── model/
│   │   │   │   ├── Car.java
│   │   │   │   ├── Customer.java
│   │   │   │   └── Rental.java
│   │   │   └── dto/
│   │   │       └── RentRequest.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/             (Frontend Files)
│   │           ├── index.html
│   │           ├── style.css
│   │           └── script.js
└── Main.java (Original file - Reference)
```

## How to Run

### Prerequisites
- Java JDK 17 or higher
- Maven (optional if you just run the Main class from an IDE like IntelliJ or Eclipse)

### Option 1: Using Command Line (Maven)
1. Open a terminal in this folder: `c:\Users\MK MUGHAL\OneDrive\Desktop\Car-Rental-System`
2. Run the command:
   ```sh
   mvn spring-boot:run
   ```
3. Wait for the application to start. You should see logs indicating Tomcat started on port 8080.

### Option 2: Using an IDE (IntelliJ / Eclipse / VS Code)
1. Open the folder as a Project.
2. Locate `src/main/java/com/example/carrental/CarRentalApplication.java`.
3. Right-click and select **Run**.

## How to Use
1. Once the backend is running, open your web browser (Chrome, Edge, etc.).
2. Go to: **[http://localhost:8080](http://localhost:8080)**
3. You will see the **Available Cars** list.
4. Click **Rent Now**, enter your name and days to rent a car.
5. To return, switch to the "Return a Car" tab and enter the Car ID (e.g., `C001`).

## Tech Stack
- **Backend**: Java, Spring Boot (Web)
- **Frontend**: HTML5, CSS3, JavaScript (Fetch API)
- **Data**: In-memory (ArrayList)
- **Design**: Clean, Mobile-responsive UI

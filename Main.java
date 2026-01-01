import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
import java.text.NumberFormat;
import java.util.Locale;

/* ===================== CAR CLASS ===================== */
class Car {
    private String carId;
    private String brand;
    private String model;
    private double basePricePerDay;
    private boolean isAvailable;

    public Car(String carId, String brand, String model, double basePricePerDay) {
        this.carId = carId;
        this.brand = brand;
        this.model = model;
        this.basePricePerDay = basePricePerDay;
        this.isAvailable = true;
    }

    public String getCarId() {
        return carId;
    }

    public String getBrand() {
        return brand;
    }

    public String getModel() {
        return model;
    }

    public boolean isAvailable() {
        return isAvailable;
    }

    public double calculatePrice(int days) {
        return basePricePerDay * days;
    }

    public void rent() {
        isAvailable = false;
    }

    public void returnCar() {
        isAvailable = true;
    }
}

/* ===================== CUSTOMER CLASS ===================== */
class Customer {
    private String customerId;
    private String name;

    public Customer(String customerId, String name) {
        this.customerId = customerId;
        this.name = name;
    }

    public String getCustomerId() {
        return customerId;
    }

    public String getName() {
        return name;
    }
}

/* ===================== RENTAL CLASS ===================== */
class Rental {
    private Car car;
    private Customer customer;
    private int days;

    public Rental(Car car, Customer customer, int days) {
        this.car = car;
        this.customer = customer;
        this.days = days;
    }

    public Car getCar() {
        return car;
    }

    public Customer getCustomer() {
        return customer;
    }

    public int getDays() {
        return days;
    }
}

/* ===================== CAR RENTAL SYSTEM ===================== */
class CarRentalSystem {

    private List<Car> cars = new ArrayList<>();
    private List<Customer> customers = new ArrayList<>();
    private List<Rental> rentals = new ArrayList<>();

    private NumberFormat inrFormat =
            NumberFormat.getCurrencyInstance(new Locale("en", "IN"));

    public void addCar(Car car) {
        cars.add(car);
    }

    public void rentCar(Car car, Customer customer, int days) {
        car.rent();
        rentals.add(new Rental(car, customer, days));
    }

    public void returnCar(Car car) {
        car.returnCar();
        rentals.removeIf(r -> r.getCar() == car);
    }

    public void menu() {
        Scanner sc = new Scanner(System.in);

        while (true) {
            System.out.println("\n===== CAR RENTAL SYSTEM =====");
            System.out.println("1. Rent a Car");
            System.out.println("2. Return a Car");
            System.out.println("3. Exit");
            System.out.print("Enter choice: ");

            int choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {

                /* ---------- RENT CAR ---------- */
                case 1:
                    System.out.print("\nEnter your name: ");
                    String name = sc.nextLine();

                    System.out.println("\nAvailable Cars:");
                    for (Car car : cars) {
                        if (car.isAvailable()) {
                            System.out.println(
                                car.getCarId() + " - " +
                                car.getBrand() + " " +
                                car.getModel()
                            );
                        }
                    }

                    System.out.print("\nEnter Car ID: ");
                    String carId = sc.nextLine();

                    System.out.print("Enter rental days: ");
                    int days = sc.nextInt();
                    sc.nextLine();

                    Car selectedCar = null;
                    for (Car car : cars) {
                        if (car.getCarId().equals(carId) && car.isAvailable()) {
                            selectedCar = car;
                            break;
                        }
                    }

                    if (selectedCar == null) {
                        System.out.println("Invalid car ID or car not available.");
                        break;
                    }

                    Customer customer =
                            new Customer("CUS" + (customers.size() + 1), name);
                    customers.add(customer);

                    double totalPrice =
                            selectedCar.calculatePrice(days);

                    System.out.println("\n--- RENTAL DETAILS ---");
                    System.out.println("Customer ID : " + customer.getCustomerId());
                    System.out.println("Customer    : " + customer.getName());
                    System.out.println("Car          : " +
                            selectedCar.getBrand() + " " + selectedCar.getModel());
                    System.out.println("Days         : " + days);
                    System.out.println("Total Price  : " +
                            inrFormat.format(totalPrice));

                    System.out.print("\nConfirm Rental (Y/N): ");
                    String confirm = sc.nextLine();

                    if (confirm.equalsIgnoreCase("Y")) {
                        rentCar(selectedCar, customer, days);
                        System.out.println("Car rented successfully ✅");
                    } else {
                        System.out.println("Rental cancelled ❌");
                    }
                    break;

                /* ---------- RETURN CAR ---------- */
                case 2:
                    System.out.print("\nEnter Car ID to return: ");
                    String returnId = sc.nextLine();

                    Car returnCar = null;
                    for (Car car : cars) {
                        if (car.getCarId().equals(returnId) && !car.isAvailable()) {
                            returnCar = car;
                            break;
                        }
                    }

                    if (returnCar != null) {
                        returnCar(returnCar);
                        System.out.println("Car returned successfully ✅");
                    } else {
                        System.out.println("Invalid Car ID or car not rented ❌");
                    }
                    break;

                case 3:
                    System.out.println("\nThank you for using Car Rental System 🙏");
                    return;

                default:
                    System.out.println("Invalid choice ❌");
            }
        }
    }
}

/* ===================== MAIN CLASS ===================== */
public class Main {
    public static void main(String[] args) {

        CarRentalSystem system = new CarRentalSystem();

        // 🚗 ADDING MORE CARS (INDIAN MARKET)
        system.addCar(new Car("C001", "Maruti", "Swift", 250));
        system.addCar(new Car("C002", "Hyundai", "Creta", 400));
        system.addCar(new Car("C003", "Honda", "City", 350));
        system.addCar(new Car("C004", "Tata", "Harrier", 450));
        system.addCar(new Car("C005", "Mahindra", "Thar", 550));
        system.addCar(new Car("C006", "Toyota", "Innova", 500));
        system.addCar(new Car("C007", "Kia", "Seltos", 420));
        system.addCar(new Car("C008", "Skoda", "Slavia", 380));

        system.menu();
    }
}

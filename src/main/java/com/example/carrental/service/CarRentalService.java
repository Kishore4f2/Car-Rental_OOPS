package com.example.carrental.service;

import com.example.carrental.model.Car;
import com.example.carrental.model.Customer;
import com.example.carrental.model.Rental;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CarRentalService {

    private List<Car> cars = new ArrayList<>();
    private List<Customer> customers = new ArrayList<>();
    private List<Rental> rentals = new ArrayList<>();

    public CarRentalService() {
        // Initialize with default cars as per original Main.java
        cars.add(new Car("C001", "Maruti", "Swift", 250));
        cars.add(new Car("C002", "Hyundai", "Creta", 400));
        cars.add(new Car("C003", "Honda", "City", 350));
        cars.add(new Car("C004", "Tata", "Harrier", 450));
        cars.add(new Car("C005", "Mahindra", "Thar", 550));
        cars.add(new Car("C006", "Toyota", "Innova", 500));
        cars.add(new Car("C007", "Kia", "Seltos", 420));
        cars.add(new Car("C008", "Skoda", "Slavia", 380));
    }

    public List<Car> getAllCars() {
        return cars;
    }

    public List<Car> getAvailableCars() {
        return cars.stream()
                .filter(Car::isAvailable)
                .collect(Collectors.toList());
    }

    public Rental rentCar(String carId, String customerName, int days) {
        Optional<Car> carOpt = cars.stream()
                .filter(c -> c.getCarId().equals(carId) && c.isAvailable())
                .findFirst();

        if (carOpt.isPresent()) {
            Car car = carOpt.get();
            car.rent();

            // Generate simple customer ID
            String customerId = "CUS" + (customers.size() + 1);
            Customer customer = new Customer(customerId, customerName);
            customers.add(customer);

            Rental rental = new Rental(car, customer, days);
            rentals.add(rental);
            return rental;
        }
        return null; // or throw Exception
    }

    public Car returnCar(String carId) {
        Optional<Rental> rentalOpt = rentals.stream()
                .filter(r -> r.getCar().getCarId().equals(carId))
                .findFirst();

        if (rentalOpt.isPresent()) {
            Rental rental = rentalOpt.get();
            Car car = rental.getCar();
            car.returnCar();
            rentals.remove(rental);
            return car;
        }
        return null;
    }
}

package com.example.carrental.controller;

import com.example.carrental.dto.RentRequest;
import com.example.carrental.model.Car;
import com.example.carrental.model.Rental;
import com.example.carrental.service.CarRentalService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.text.NumberFormat;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allow frontend access
public class CarRentalController {

    private final CarRentalService rentalService;
    private final NumberFormat inrFormat = NumberFormat.getCurrencyInstance(new Locale("en", "IN"));

    public CarRentalController(CarRentalService rentalService) {
        this.rentalService = rentalService;
    }

    @GetMapping("/cars")
    public List<Car> getAllCars() {
        return rentalService.getAllCars();
    }

    @GetMapping("/cars/available")
    public List<Car> getAvailableCars() {
        return rentalService.getAvailableCars();
    }

    @PostMapping("/rent")
    public ResponseEntity<?> rentCar(@RequestBody RentRequest request) {
        Rental rental = rentalService.rentCar(request.getCarId(), request.getCustomerName(), request.getDays());

        if (rental != null) {
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Car rented successfully successfully ✅");
            response.put("customerName", rental.getCustomer().getName());
            response.put("car", rental.getCar().getBrand() + " " + rental.getCar().getModel());
            response.put("days", rental.getDays());

            double totalPrice = rental.getCar().calculatePrice(rental.getDays());
            response.put("totalPrice", totalPrice);
            response.put("formattedPrice", inrFormat.format(totalPrice));

            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body("Invalid car ID or car not available.");
        }
    }

    @PostMapping("/return/{carId}")
    public ResponseEntity<?> returnCar(@PathVariable String carId) {
        Car car = rentalService.returnCar(carId);

        if (car != null) {
            return ResponseEntity.ok("Car returned successfully ✅");
        } else {
            return ResponseEntity.badRequest().body("Invalid Car ID or car not rented ❌");
        }
    }
}

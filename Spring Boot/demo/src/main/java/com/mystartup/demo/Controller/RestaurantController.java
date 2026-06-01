package com.mystartup.demo.Controller;

import com.mystartup.demo.Model.Restaurant;
import com.mystartup.demo.Repository.RestaurantRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

    private final RestaurantRepository restaurantRepository;

    public RestaurantController(RestaurantRepository restaurantRepository) {
        this.restaurantRepository = restaurantRepository;
    }

    @GetMapping("/hello")
    public String hello() {
        return "Hello from the RestaurantController!";
    }

    @GetMapping("/all")
    public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }

    @GetMapping("/search")
    public List<Restaurant> searchRestaurants(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String name) {
        
        String query = "";
        if (city != null && !city.isBlank()) {
            query = city.trim();
        } else if (name != null && !name.isBlank()) {
            query = name.trim();
        }

        if (query.isBlank()) {
            return restaurantRepository.findAll();
        }

        return restaurantRepository.findByNameContainingIgnoreCaseOrAddressContainingIgnoreCase(query, query);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Restaurant> getRestaurantById(@PathVariable int id) {
        return restaurantRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

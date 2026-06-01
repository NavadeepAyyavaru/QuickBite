package com.mystartup.demo.Controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mystartup.demo.Model.MenuItem;
import com.mystartup.demo.Service.MenuService;

import jakarta.validation.Valid;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/menu")
public class MenuItemController {

    private final MenuService menuService;

    public MenuItemController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping("/all")
    public List<MenuItem> getAllItems(@RequestParam(required = false) Integer restaurantId) {
        if (restaurantId != null) {
            return menuService.getItemsByRestaurantId(restaurantId);
        }
        return menuService.getAllItems();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<MenuItem> getItemById(@PathVariable int id) {
        MenuItem item = menuService.getItemById(id);
        if (item != null) {
            return ResponseEntity.ok(item);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/add")
    public ResponseEntity<MenuItem> addItem(@Valid @RequestBody MenuItem item) {
        MenuItem created = menuService.addItem(item);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
    
    @PutMapping("/update/{id}")
    public ResponseEntity<MenuItem> updateItem(@PathVariable int id, @Valid @RequestBody MenuItem item) {
        MenuItem updated = menuService.updateItem(id, item);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable int id) {
        boolean deleted = menuService.deleteItem(id);
        if (deleted) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}

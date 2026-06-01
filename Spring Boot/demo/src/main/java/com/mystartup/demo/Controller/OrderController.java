package com.mystartup.demo.Controller;

import com.mystartup.demo.Model.Order;
import com.mystartup.demo.Service.OrderService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/all")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable int id) {
        Order order = orderService.getOrderById(id);
        if (order == null)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(order);
    }

    @PostMapping("/place")
    public ResponseEntity<Order> placeOrder(@Valid @RequestBody Order order) {
        Order placed = orderService.placeOrder(order);
        return ResponseEntity.status(HttpStatus.CREATED).body(placed);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Order> updateOrder(
            @PathVariable int id,
            @Valid @RequestBody Order updatedOrder) {
        Order updated = orderService.updateOrder(id, updatedOrder);
        if (updated == null)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(updated);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable int id,
            @RequestParam String status) {
        Order updated = orderService.updateOrderStatus(id, status);
        if (updated == null)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> cancelOrder(@PathVariable int id) {
        boolean removed = orderService.cancelOrder(id);
        if (!removed)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok("Order #" + id + " cancelled");
    }

    @GetMapping("/customer/{name}")
    public List<Order> getByCustomerName(@PathVariable String name) {
        return orderService.findByCustomerName(name);
    }

    @GetMapping("/status/{status}")
    public List<Order> getByStatus(@PathVariable String status) {
        return orderService.findByStatus(status);
    }

    @GetMapping("/totalPrice/{totalPrice}")
    public List<Order> getByTotalPriceGreaterThan(@PathVariable double totalPrice) {
        return orderService.findByTotalPriceGreaterThan(totalPrice);
    }
}
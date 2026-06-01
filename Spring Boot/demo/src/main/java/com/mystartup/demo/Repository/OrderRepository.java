package com.mystartup.demo.Repository;

import com.mystartup.demo.Model.Order;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderRepository extends JpaRepository<Order, Integer> {
    // 👆 JpaRepository<EntityClass, PrimaryKeyType>

    // That's it. Seriously. You get ALL of this for FREE:
    // ✅ save(order)          → INSERT or UPDATE
    // ✅ findById(id)         → SELECT WHERE id = ?
    // ✅ findAll()            → SELECT * FROM orders
    // ✅ deleteById(id)       → DELETE WHERE id = ?
    // ✅ existsById(id)       → check if exists
    // ✅ count()              → SELECT COUNT(*)

     // Spring reads the method name and writes the SQL automatically!
    List<Order> findByCustomerName(String customerName);
    // → SELECT * FROM orders WHERE customer_name = ?

    List<Order> findByStatus(String status);
    // → SELECT * FROM orders WHERE status = ?

    List<Order> findByTotalPriceGreaterThan(double totalPrice);
    // → SELECT * FROM orders WHERE total_price > ?

    List<Order> findByCustomerNameAndStatus(String name, String status);
    // → SELECT * FROM orders WHERE customer_name = ? AND status = ?
}
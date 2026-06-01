package com.mystartup.demo.Service;

import java.util.List;
import com.mystartup.demo.Model.Order;

public interface OrderService {
    
    List<Order> getAllOrders();
    Order getOrderById(int id);
    Order placeOrder(Order order);
    boolean cancelOrder(int id);
    Order updateOrder(int id, Order updatedOrder);
    Order updateOrderStatus(int id, String status);

    List<Order> findByCustomerName(String customerName);
    List<Order> findByStatus(String status);
    List<Order> findByTotalPriceGreaterThan(double totalPrice);
}

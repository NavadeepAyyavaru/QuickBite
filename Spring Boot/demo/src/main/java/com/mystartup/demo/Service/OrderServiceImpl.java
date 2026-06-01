package com.mystartup.demo.Service;

import com.mystartup.demo.Model.Order;
import com.mystartup.demo.Repository.OrderRepository;
import com.mystartup.demo.Exceptions.BadRequestException;
import com.mystartup.demo.Exceptions.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@SuppressWarnings("null")
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;

    public OrderServiceImpl(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Override
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @Override
    public Order getOrderById(int id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Order with ID " + id + " not found"
                ));
    }

    @Override
    public Order placeOrder(Order order) {
        if (order.getCustomerName() == null || order.getCustomerName().isBlank()) {
            throw new BadRequestException("Customer name cannot be empty");
        }
        if (order.getRestaurantName() == null || order.getRestaurantName().isBlank()) {
            throw new BadRequestException("Restaurant name cannot be empty");
        }
        if (order.getTotalPrice() <= 0) {
            throw new BadRequestException("Total price must be greater than 0");
        }

        order.setStatus("CONFIRMED");
        return orderRepository.save(order);
    }

    @Override
    public Order updateOrder(int id, Order updatedOrder) {
        Order existing = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Order with ID " + id + " not found"
                ));

        existing.setCustomerName(updatedOrder.getCustomerName());
        existing.setRestaurantName(updatedOrder.getRestaurantName());
        existing.setTotalPrice(updatedOrder.getTotalPrice());
        existing.setDeliveryAddress(updatedOrder.getDeliveryAddress());
        existing.setItems(updatedOrder.getItems());

        return orderRepository.save(existing);
    }

    @Override
    public Order updateOrderStatus(int id, String status) {
        Order existing = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Order with ID " + id + " not found"
                ));
        existing.setStatus(status);
        return orderRepository.save(existing);
    }

    @Override
    public boolean cancelOrder(int id) {
        if (!orderRepository.existsById(id)) {
            throw new ResourceNotFoundException(
                    "Order with ID " + id + " not found — cannot cancel"
            );
        }
        orderRepository.deleteById(id);
        return true;
    }

    @Override
    public List<Order> findByCustomerName(String customerName) {
        if (customerName == null || customerName.isBlank()) {
            throw new BadRequestException("Customer name cannot be empty for search");
        }
        return orderRepository.findByCustomerName(customerName);
    }

    @Override
    public List<Order> findByStatus(String status) {
        if (status == null || status.isBlank()) {
            throw new BadRequestException("Status cannot be empty for search");
        }
        return orderRepository.findByStatus(status);
    }

    @Override
    public List<Order> findByTotalPriceGreaterThan(double totalPrice) {
        if (totalPrice < 0) {
            throw new BadRequestException("Price filter cannot be negative");
        }
        return orderRepository.findByTotalPriceGreaterThan(totalPrice);
    }
}